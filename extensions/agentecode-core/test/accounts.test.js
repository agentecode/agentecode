/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

'use strict';

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const accounts = require('../lib/accounts');

const home = path.join(os.tmpdir(), 'agentecode-accounts-home');

describe('Contas do Claude', () => {
	test('sem configuracao existe so a conta padrao, na pasta ~/.claude', () => {
		const [only, ...rest] = accounts.normalizeAccounts(undefined, home);
		assert.equal(rest.length, 0);
		assert.equal(only.isDefault, true);
		assert.equal(only.dir, path.join(home, '.claude'));
	});

	test('conta extra entra com pasta sugerida e a conta padrao continua na frente', () => {
		const list = accounts.normalizeAccounts([{ name: 'Pessoal', icon: 'home' }], home);
		assert.deepEqual(list.map(a => [a.id, a.isDefault]), [['default', true], ['pessoal', false]]);
		assert.equal(list[1].dir, path.join(home, '.claude-pessoal'));
		assert.equal(list[1].icon, 'home');
	});

	test('uma entrada que aponta para ~/.claude vira a conta padrao, com o nome dado', () => {
		const list = accounts.normalizeAccounts([{ name: 'Eficaz', icon: 'briefcase', configDir: '~/.claude' }, { name: 'Pessoal' }], home);
		assert.deepEqual(list.map(a => [a.name, a.isDefault]), [['Eficaz', true], ['Pessoal', false]]);
	});

	test('entradas invalidas, repetidas e icones estranhos sao tratados', () => {
		const list = accounts.normalizeAccounts([null, { name: '  ' }, { name: 'Ana', icon: '<x>' }, { name: 'ANA' }], home);
		assert.deepEqual(list.map(a => a.id), ['default', 'ana']);
		assert.equal(list[1].icon, accounts.DEFAULT_ICON);
	});

	test('claudeCode.environmentVariables: troca so CLAUDE_CONFIG_DIR e preserva as outras variaveis', () => {
		const current = [{ name: 'FOO', value: '1' }, { name: 'CLAUDE_CONFIG_DIR', value: 'x' }];
		assert.deepEqual(accounts.withConfigDir(current, 'D:\\c'), [{ name: 'FOO', value: '1' }, { name: 'CLAUDE_CONFIG_DIR', value: 'D:\\c' }]);
		assert.deepEqual(accounts.withConfigDir(current, null), [{ name: 'FOO', value: '1' }]);
		assert.deepEqual(accounts.withConfigDir(undefined, null), []);
	});

	test('a conta ativa define CLAUDE_CONFIG_DIR no ambiente, e a padrao o remove', () => {
		const [def, other] = accounts.normalizeAccounts([{ name: 'Pessoal' }], home);
		const env = {};
		accounts.applyToEnv(other, env);
		assert.equal(env.CLAUDE_CONFIG_DIR, other.dir);
		accounts.applyToEnv(def, env);
		assert.equal('CLAUDE_CONFIG_DIR' in env, false);
	});

	test('login e detectado pelo .credentials.json da pasta da conta', () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agentecode-acc-'));
		try {
			const account = { dir };
			assert.equal(accounts.isLoggedIn(account), false);
			fs.writeFileSync(path.join(dir, '.credentials.json'), '{}');
			assert.equal(accounts.isLoggedIn(account), true);
		} finally {
			fs.rmSync(dir, { recursive: true, force: true });
		}
	});

	test('cache de uso: cada conta tem a propria pasta', () => {
		const direct = require('../lib/usage/direct');
		const before = process.env.CLAUDE_CONFIG_DIR;
		try {
			delete process.env.CLAUDE_CONFIG_DIR;
			const base = direct.storeDir();
			process.env.CLAUDE_CONFIG_DIR = path.join(os.homedir(), '.claude');
			assert.equal(direct.storeDir(), base);
			process.env.CLAUDE_CONFIG_DIR = path.join(os.homedir(), '.claude-pessoal');
			assert.notEqual(direct.storeDir(), base);
			assert.ok(direct.storeDir().startsWith(base));
		} finally {
			if (before === undefined) {
				delete process.env.CLAUDE_CONFIG_DIR;
			} else {
				process.env.CLAUDE_CONFIG_DIR = before;
			}
		}
	});
});
