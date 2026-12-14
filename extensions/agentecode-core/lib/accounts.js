/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

'use strict';

// Contas do Claude Code: cada conta tem uma pasta de configuracao propria (CLAUDE_CONFIG_DIR), que guarda login,
// historico e memoria. Logica pura, sem VS Code, para poder ser testada.

const fs = require('fs');
const os = require('os');
const path = require('path');

const ENV_NAME = 'CLAUDE_CONFIG_DIR';
const DEFAULT_ICON = 'account';

/** Icones (codicons) oferecidos ao criar uma conta. */
const ICONS = ['account', 'briefcase', 'home', 'organization', 'rocket', 'star-full', 'heart', 'beaker', 'globe', 'lock'];

const defaultDir = (home = os.homedir()) => path.join(home, '.claude');

/** Nome sem acentos, minusculo, com hifens: serve de id e de sufixo da pasta. */
const slug = value =>
	String(value || '')
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');

const expandHome = (value, home) => (value === '~' ? home : /^~[\\/]/.test(value) ? path.join(home, value.slice(2)) : value);

const sameDir = (a, b) => path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase();

const validIcon = icon => (typeof icon === 'string' && /^[a-z0-9-]+$/.test(icon) ? icon : DEFAULT_ICON);

/**
 * Lista final de contas a partir da configuracao `agentecode.accounts`. A conta da pasta padrao (~/.claude) sempre
 * existe: se nenhuma entrada apontar para ela, entra uma conta "Default" na frente.
 * @param {unknown} raw
 * @param {string} [home]
 * @returns {{ id: string, name: string, icon: string, dir: string, isDefault: boolean }[]}
 */
function normalizeAccounts(raw, home = os.homedir()) {
	const list = [];
	const seen = new Set();
	for (const entry of Array.isArray(raw) ? raw : []) {
		if (!entry || typeof entry.name !== 'string' || !entry.name.trim()) {
			continue;
		}
		const id = slug(entry.name);
		if (!id || seen.has(id)) {
			continue;
		}
		seen.add(id);
		const configured = typeof entry.configDir === 'string' ? entry.configDir.trim() : '';
		const dir = configured ? path.resolve(expandHome(configured, home)) : path.join(home, `.claude-${id}`);
		list.push({ id, name: entry.name.trim(), icon: validIcon(entry.icon), dir, isDefault: sameDir(dir, defaultDir(home)) });
	}
	if (!list.some(account => account.isDefault)) {
		list.unshift({ id: seen.has('default') ? 'default-account' : 'default', name: 'Default', icon: DEFAULT_ICON, dir: defaultDir(home), isDefault: true });
	}
	return list;
}

/**
 * Valor novo de `claudeCode.environmentVariables`: mantem as outras variaveis e deixa CLAUDE_CONFIG_DIR so quando a
 * conta nao usa a pasta padrao.
 * @param {unknown} current lista atual ([{ name, value }])
 * @param {string | null} dir pasta da conta, ou null para a conta padrao
 */
function withConfigDir(current, dir) {
	const others = (Array.isArray(current) ? current : []).filter(item => !(item && item.name === ENV_NAME));
	return dir ? [...others, { name: ENV_NAME, value: dir }] : others;
}

/** Aplica a conta no ambiente deste processo (medidor de uso, historico, hook). */
function applyToEnv(account, env = process.env) {
	if (account.isDefault) {
		delete env[ENV_NAME];
	} else {
		env[ENV_NAME] = account.dir;
	}
}

/** O Claude Code guarda o login em `<pasta>/.credentials.json`. */
const isLoggedIn = account => fs.existsSync(path.join(account.dir, '.credentials.json'));

/** Pasta sugerida para uma conta nova, a partir do nome. */
const suggestDir = (name, home = os.homedir()) => path.join(home, `.claude-${slug(name) || 'conta'}`);

module.exports = { ENV_NAME, ICONS, DEFAULT_ICON, defaultDir, slug, sameDir, normalizeAccounts, withConfigDir, applyToEnv, isLoggedIn, suggestDir };
