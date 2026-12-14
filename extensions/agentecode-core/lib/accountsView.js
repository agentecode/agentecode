/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

'use strict';

const vscode = require('vscode');
const accounts = require('./accounts');
const { t } = require('./i18n');

const ACTIVE_KEY = 'agentecode.activeAccount';

/** Seletor de contas do Claude Code na barra de status: cada conta com nome, icone e pasta propria. */
function registerAccounts(context) {
	const settings = () => vscode.workspace.getConfiguration('agentecode');
	const list = () => accounts.normalizeAccounts(settings().get('accounts'));
	const active = () => {
		const all = list();
		return all.find(account => account.id === context.globalState.get(ACTIVE_KEY)) || all[0];
	};

	const item = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 10005);
	item.name = t('Claude account');
	item.command = 'agentecode.accounts.switch';

	const render = () => {
		const current = active();
		// Com uma conta so (a padrao, sem nada configurado) nao ha o que escolher: o item some.
		if (list().length < 2) {
			item.hide();
			return;
		}
		item.text = `$(${current.icon}) ${current.name}`;
		item.tooltip = t('Claude account: {0}. Click to switch.', current.name);
		item.show();
	};

	const select = async account => {
		await context.globalState.update(ACTIVE_KEY, account.id);
		const claude = vscode.workspace.getConfiguration('claudeCode');
		await claude.update('environmentVariables', accounts.withConfigDir(claude.get('environmentVariables'), account.isDefault ? null : account.dir), vscode.ConfigurationTarget.Global);
		accounts.applyToEnv(account);
		render();
		const reload = t('Reload Window');
		const message = accounts.isLoggedIn(account)
			? t('Claude account switched to {0}. Reload the window so Claude Code uses it.', account.name)
			: t('Claude account switched to {0}, which is not signed in yet. Reload the window, open Claude Code and sign in.', account.name);
		if ((await vscode.window.showInformationMessage(message, reload)) === reload) {
			await vscode.commands.executeCommand('workbench.action.reloadWindow');
		}
	};

	const pickIcon = () =>
		vscode.window.showQuickPick(
			accounts.ICONS.map(icon => ({ label: `$(${icon}) ${icon}`, icon })),
			{ placeHolder: t('Choose an icon for the account') },
		);

	const switchAccount = async () => {
		const current = active();
		const picked = await vscode.window.showQuickPick(
			[
				...list().map(account => ({
					label: `$(${account.icon}) ${account.name}`,
					description: account.id === current.id ? t('active') : accounts.isLoggedIn(account) ? '' : t('not signed in'),
					detail: account.dir,
					account,
				})),
				{ label: `$(add) ${t('Add account...')}`, add: true },
			],
			{ placeHolder: t('Switch Claude account') },
		);
		if (!picked) {
			return;
		}
		if (picked.add) {
			await addAccount();
		} else if (picked.account.id !== current.id) {
			await select(picked.account);
		}
	};

	const addAccount = async () => {
		const stored = Array.isArray(settings().get('accounts')) ? [...settings().get('accounts')] : [];
		const entries = [];
		// Primeira conta extra: a conta que ja existe (pasta padrao) tambem precisa de nome e icone.
		if (stored.length === 0) {
			const currentName = await vscode.window.showInputBox({ prompt: t('Name for the account you already use (default folder)'), value: 'Principal' });
			if (!currentName) {
				return;
			}
			const currentIcon = await pickIcon();
			if (!currentIcon) {
				return;
			}
			entries.push({ name: currentName.trim(), icon: currentIcon.icon, configDir: accounts.defaultDir() });
		}
		const taken = new Set([...stored, ...entries].map(entry => accounts.slug(entry.name)));
		const name = await vscode.window.showInputBox({
			prompt: t('Name of the new account'),
			validateInput: value => (!accounts.slug(value) ? t('Enter a name') : taken.has(accounts.slug(value)) ? t('An account with this name already exists') : undefined),
		});
		if (!name) {
			return;
		}
		const icon = await pickIcon();
		if (!icon) {
			return;
		}
		const configDir = await vscode.window.showInputBox({ prompt: t('Folder for this account (login and history stay there)'), value: accounts.suggestDir(name) });
		if (!configDir) {
			return;
		}
		entries.push({ name: name.trim(), icon: icon.icon, configDir: configDir.trim() });
		await settings().update('accounts', [...stored, ...entries], vscode.ConfigurationTarget.Global);
		render();
		const created = list().find(account => account.id === accounts.slug(name));
		if (created && (await vscode.window.showInformationMessage(t('Account {0} added. Switch to it now?', created.name), t('Switch'))) === t('Switch')) {
			await select(created);
		}
	};

	accounts.applyToEnv(active());
	render();
	context.subscriptions.push(
		item,
		vscode.commands.registerCommand('agentecode.accounts.switch', switchAccount),
		vscode.commands.registerCommand('agentecode.accounts.add', addAccount),
		vscode.workspace.onDidChangeConfiguration(event => event.affectsConfiguration('agentecode.accounts') && render()),
	);
}

module.exports = { registerAccounts };
