# Novidades do AgenteCode

Uma seção por versão, da mais nova para a mais antiga. O título de cada seção precisa ter o formato `## vX.Y.Z - data`.

## v1.0.34 - 14/12/2026

You can now switch between Claude accounts from the status bar.

- **Account switcher:** when you have more than one account, the status bar shows the active one with its own icon. Click it to pick another. Run Add Claude Account to create one: you choose a name, an icon and a folder, and each account keeps its own login and history in that folder.
- **How switching works:** the IDE points Claude Code at the folder of the chosen account and asks you to reload the window. An account that has not signed in yet is marked, and you sign in once from the Claude panel.
- **Usage limits per account:** the 5h and 7d numbers in the status bar now come from the active account, instead of showing the other one's.

## v1.0.33 - 24/11/2026

The branch name now shows up when you open a subfolder of a Git repository.

- **Repository in a parent folder opens by default:** if you open a folder inside a repository (for example the `src` folder of a solution), the IDE now opens that repository on its own, so the branch appears in the status bar and Source Control works. Before, it only asked, and choosing Never left the branch hidden. You can change this with the `git.openRepositoryInParentFolders` setting.

## v1.0.32 - 16/11/2026

Turning on the Claude-finished notification is now one click.

- **No hidden command:** when the bell in the status bar is on and the Claude Code hook is not installed yet, the IDE shows a notice with an Install Now button. It appears when you turn the bell on and when the IDE opens, and you can choose not to see it again. The Install Claude Done Hook command is still there if you prefer the palette.

## v1.0.31 - 16/11/2026

The IDE can now tell you when Claude finishes a task.

- **Bell in the status bar:** click it to turn the notification on or off. Right-click it for a menu with the three choices (off, flash the taskbar, bring the window to the front) and their shortcuts. Ctrl+Alt+Shift+B turns it on or off and Ctrl+Alt+Shift+N opens a list. It is off by default.
- **How it works:** run the command Install Claude Done Hook once. It adds a Stop hook to the Claude Code settings (asking first and keeping a backup of the file), which tells the IDE every time Claude finishes a response. The IDE only reacts when it is not in focus, and only the window that has the project that finished. Remove Claude Done Hook undoes it. The hook needs Node.js.
- **Windows:** bringing the window to the front now works even when you are using another app. Before, Windows only highlighted the taskbar icon.

## v1.0.30 - 12/11/2026

A much more detailed Usage history, and it no longer forgets deleted conversations.

- **Details of a day:** click any bar in the chart (today is shown by default) to see where the cost comes from: cache read, cache write, new input and output. You also get the cost by conversation, by hour, the most expensive replies, and numbers such as replies, average per reply and average and largest context.
- **Compare periods:** the chosen period (7, 30 or 90 days) against the one right before it, with cost, replies, cost per reply, average context and output per reply, and the change in percent.
- **Subscription limits over time:** the 5h and 7d percentages are now saved on every reading. A table shows, for each day, the cost, the 5h peak, how much the weekly limit rose and the estimated US$ per point, so you can tell whether the same work is using more of the limit than in other weeks.
- **Deleted conversations keep counting:** the history keeps its own totals. When Claude Code, or you, delete a conversation, what it had spent stays in the history, marked as deleted. The IDE saves each conversation shortly after Claude writes to it. Conversations deleted before this version cannot be recovered.

## v1.0.29 - 12/11/2026

Comments get easier to use, and a duplicate file in the changes list is fixed.

- **Comment on a whole file:** every file row in Agent Changes has a comment icon after its tags, so you can also comment on new, modified and deleted files. Hover the icons to see what each one covers.
- **Send to Claude pastes for you:** the button now puts the comments in the Claude Code chat message box. You read them and press Enter to send.
- **One comment per hunk:** hunks with identical text in the same file no longer open or share the same comment.
- **No more duplicated files:** a file that Claude wrote with differently spelled paths (for example, upper and lower case drive letters) showed up twice, once as NEW and once as MODIFIED. It now appears once, compared with its state before the first change. This also makes reverting safer.

## v1.0.28 - 12/11/2026

Comments on the hunks in the Agent Changes panel.

- **Comment on a hunk:** each hunk of a modified file has a comment icon right after its line number. Click it, write your note and save with Ctrl+Enter. The comment shows under the hunk and you can edit or remove it.
- **Send to Claude:** a bar at the bottom of the panel counts your comments. The button copies them, with file, line and code, ready to paste in the Claude Code chat. It also lists the hunks and files you discarded, so Claude does not apply them again.
- Comments are kept per conversation. Sending clears the comments and the discarded list.

## v1.0.27 - 11/11/2026

Stack Agent Sessions and Claude Code on top of each other.

- **Stack button** in the title bar of the Agent Sessions window puts Claude Code below Session History and Agent Changes, in the same side bar, so you see both at once. Drag the divider to resize.
- **Swap button** moves Claude Code to the top or back to the bottom. Session History and Agent Changes always keep their usual order.
- **Separate button** returns to the default: Agent Sessions and Claude Code as tabs. Nothing changes unless you press the stack button.
- The same commands are available from the Command Palette (Stack, Swap, Separate).

## v1.0.26 - 11/11/2026

More ways to open the files Claude mentions in the chat.

- **Ctrl+Click on a file link in the Claude Code chat** shows the file in the Windows File Explorer (Finder on macOS), selected, instead of opening it in the editor. A plain click still opens it in the editor.
- **Richer right-click menu on file links:** **Open in Editor**, **Reveal in File Explorer**, **Copy Path** and **Copy Link**. Links to web pages keep the chat's own menu. If the file does not exist, you get a message with the path.

## v1.0.25 - 10/11/2026

Agent Sessions and Claude Code side by side, with one button.

- **Split or join button:** in the header of "Session History" there is a new button that moves **Agent Sessions** to the left side bar, so it stays visible next to your code while Claude Code stays on the right. Click it again to join them back as tabs on the right. The choice is remembered when you reopen the IDE. The same actions are in the Command Palette as "Split Agent Sessions Beside Claude Code" and "Join Agent Sessions With Claude Code".

## v1.0.24 - 10/11/2026

Find files fast in "Agent Changes", and see at a glance which ones are modified.

- **Search box in "Agent Changes":** type part of a name, a folder or a file type and the list filters as you type. `razor` finds the `.razor` files, `natureza builder` needs both words, and `c#` finds by the type badge. It also understands the tags: `new`, `modified`, `deleted`, `sensitive` and `terminal`. Press `Esc` or the x to clear it.
- **Buttons follow the search:** while a search is on, the buttons become **Accept N shown** and **Discard N shown** and only act on the files you can see, so nothing hidden is reverted by mistake.
- **MODIFIED tag:** modified files now have a blue **MODIFIED** tag, like the **NEW** one on new files. The status tags come first, then the others such as **TERMINAL**.

## v1.0.23 - 10/11/2026

Agent changes stop showing what you already committed, and the 2026 themes get closer to Visual Studio on Razor files.

- **Committed changes leave "Agent Changes":** each hunk is now compared with your last commit. What is already committed counts as accepted and disappears from the list, the margin marks and the Keep/Undo buttons, so you only see what is still pending. A file that differs from the commit only where the agent did not touch is dropped too.
- **Razor and Blazor in the 2026 themes:** HTML tags, attributes and values use the Visual Studio colors, component tags are yellow, and component parameters (`Model`, `Label`, `Class`...) are in italic.
- **Minimap view box:** the 2026 themes draw the visible area of the minimap as a dark box. Turn it on all the time with `editor.minimap.showSlider` set to `always`.

## v1.0.22 - 10/11/2026

A new theme that matches the Visual Studio look, and a cleaner code style.

- **New themes "AgenteCode One Dark Pro 2026" and "AgenteCode One Dark Pro 2026 Clean":** the editor colors come from the One Dark Pro 2026 theme of Visual Studio, so code looks the same in both. Pick it in the theme list, or only for the code with Editor Theme.
- **No more bold and italic in the themes:** keywords, types and comments are drawn in a regular weight in every AgenteCode theme. Only the style changed, the colors stay as they were.
- **Wider change bar in the minimap:** the green mark for changed lines is thicker, so it is easier to see where the file changed.

## v1.0.21 - 10/11/2026

See when each file was edited, and choose the order.

- **Edit time on each row:** "Agent Changes" now shows when each file was last modified: just the time for today, date and time for other days. Hover it for the full date.
- **Sort order:** files are listed by edit time, oldest first by default. The new **Sort** link next to Refresh switches between oldest first, newest first and by path, and your choice is remembered (setting `agentecode.review.sortOrder`). Sensitive files still come first.

## v1.0.20 - 03/11/2026

Open the real file from the agent changes, not only the diff.

- **Right-click menu in "Agent Changes":** right-clicking a file now offers **Open File in Editor (Ctrl+Click)** and **View Diff (Click)**, above the usual Cut, Copy and Paste. The same **Open File in Editor** entry is also in the right-click menu of the side list and of the Source Control list.
- **Ctrl+Click on the file name:** a plain click still opens the diff; Ctrl+Click (Cmd on macOS, or Shift+Click) opens the file itself. A file the agent deleted has nothing to open, so the menu points you to View Diff instead.

## v1.0.19 - 01/11/2026

A separate theme for the code editors, like Sublime's color scheme.

- **Editor Theme:** pick one theme for the interface and another one only for the code. The new command **Preferences: Editor Theme** (also under File > Preferences > Themes > Editor Theme) opens the same list of themes as Color Theme, with a preview as you move through it. The editor colors, syntax colors, gutter, minimap and diff colors come from the editor theme, while the rest of the window, including the Claude panel and the agent lists, keeps the Color Theme. For example, Everforest for the interface and One Dark Pro for the code.
- **Nothing changes unless you ask:** the first entry, "Match the interface theme", is selected by default, so a single theme is used everywhere, as before. Choosing it again removes the setting. The choice is stored in `agentecode.editorTheme`, so it follows your settings sync.
- Pairing a dark interface with a light editor (or the other way around) works, but the edges, such as tabs and search boxes, look best when both themes have a similar brightness.

## v1.0.18 - 01/11/2026

Sensitive files get flagged in the agent changes, and the Git branch is back in the status bar.

- **Sensitive files in "Agent changes":** files that can run commands on their own (`.vscode/tasks.json`, CI workflows, `package.json`, build scripts, git hooks), files that may hold secrets (`.env*`, keys, `appsettings.*.json`) and package files (`package-lock.json`, `*.csproj`) now show a `SENSITIVE` tag in the review panel and a warning icon in the lists, with the reason on hover. They also move to the top of the list so they do not slip past the review. Nothing is blocked: it is a hint to look closer.
- **Your own patterns:** the new setting `agentecode.review.sensitivePaths` takes extra patterns to flag, such as `db/migrations/**` or `web.config`.
- **Git branch in the status bar:** on startup the "Agent changes" source control could take the focus before Git, which hid the branch name at the bottom left. Git now keeps the focus, so the branch shows as in stock VS Code.

## v1.0.17 - 28/10/2026

Search in the Markdown preview now actually finds text.

- **Ctrl+F finds and scrolls in previews:** in v1.0.15 and v1.0.16 the find box opened in the Markdown preview but typing a word did nothing, because the IDE's Electron build lacks the function VS Code uses to search inside webviews. AgenteCode now searches the preview content itself: the first match is highlighted and scrolled into view, and `Enter` or the down arrow jumps to the next match (up arrow goes back). Like the browser's own find, it does not show a "1 of N" counter.
- This applies to every webview that gets the find box (see `agentecode.webview.findWidget`), not only Markhub.

## v1.0.16 - 28/10/2026

Markdown files open formatted, and search now works in the Markdown preview.

- **Ctrl+F works in the Markdown preview for real:** v1.0.15 added the find box only for some preview types, and the Markdown preview you get when opening a `.md` file was not one of them. Now it is. Press `Ctrl+F` with the preview focused to search the document.
- **Markdown links open formatted:** clicking a `.md` file link in the Claude Code chat (or any extension opening a Markdown file) used to show plain text. It now opens in your default Markdown editor, such as the Markhub preview. To edit the source, use "Reopen Editor With..." and pick the text editor.
- **Configurable:** `agentecode.editor.openWithDefaultEditor` lists the file patterns that open this way (default: `**/*.md`; use `[]` to turn it off). `agentecode.webview.findWidget` (default: `markhub`) still lists the extension webviews that get the find box.

## v1.0.15 - 28/10/2026

Search inside Markdown previews.

- **Ctrl+F in the Markhub preview:** pressing `Ctrl+F` with a Markhub preview focused now opens the find box, so you can search inside the document you are reading. It also works for previews restored when the IDE reopens.
- **Configurable list:** the new `agentecode.webview.findWidget` setting lists the extension webviews that get the find box (default: `markhub`). Add the name of any other preview or panel that lacks search. Extensions that enable or disable the find box themselves are not affected, and Ctrl+F keeps its usual meaning in editors, the terminal and lists.

## v1.0.14 - 27/10/2026

AgenteCode now speaks English by default, and Portuguese follows the IDE display language.

- **English first, Portuguese as a translation:** every AgenteCode screen and message (Sync, Claude Usage, Usage History, Agent Changes review, Layouts, update prompts and the sync guide) now has English as its source text. When the IDE display language is Portuguese, the Portuguese texts are shown, the same way any VS Code extension works. Install the Portuguese (Brazil) language pack from the Extensions view to get both the VS Code core and AgenteCode in Portuguese.
- **Force a language:** the new `agentecode.language` setting (`auto`, `en` or `pt-BR`) overrides the display language for AgenteCode texts only.
- **Command names and setting descriptions** (menus, Command Palette, Settings) follow the IDE display language through the standard VS Code mechanism.
- **Not translated on purpose:** these release notes before v1.0.14, the `LEIA-ME.md` written to the Sync Gist (so machines using different languages do not see false changes in each other's Gists) and technical logs.

## v1.0.13 - 27/10/2026

Layouts salvos e atualização automática mais clara.

- **Salvar e restaurar o layout da janela:** guarda a largura das barras laterais (inclusive a do Claude Code) e do painel, para você não perder o arranjo ao trocar de monitor. Há três ações: **Salvar Layout Atual** (`Ctrl+Alt+Shift+S`), **Restaurar Último Layout Salvo** (`Ctrl+Alt+Shift+R`, sem lista e sem pergunta) e **Restaurar Layout...** (`Ctrl+Alt+Shift+L`, escolhe numa lista). Elas estão no menu da engrenagem, em dois ícones na barra de status (perto do Sync) e na paleta de comandos.
- **Um layout por monitor:** salvar usa a resolução da tela como nome. Ao abrir a IDE ou mover a janela para outro monitor, o layout daquela tela é aplicado sozinho (desligue em `agentecode.layout.autoRestore`). Há também "Salvar Layout Com Nome..." para vários layouts.
- **Sincroniza com o Gist:** os layouts ficam no `settings.json` (`agentecode.layout.saved`), que o sincronismo já leva.
- **Atualização no Windows:** o normal é baixar e instalar dentro da IDE. Só quando isso falha aparece a janela "A atualização automática não funcionou", com o motivo e os botões **Baixar pelo site** e **Cancelar**. O site não abre mais sozinho.

## v1.0.12 - 27/10/2026

A verificação de atualização ficou mais confiável.

- **Sem o erro "Server returned 403":** a IDE passou a verificar a versão mais nova pela página de releases do github.com, que não tem o limite de 60 consultas por hora da API do GitHub (esse limite estourava em redes com muita gente, como escritórios). Se essa forma falhar, ela tenta a API como antes.
- **Sem mensagens técnicas:** a verificação automática que roda sozinha falha em silêncio e tenta de novo mais tarde. Quem clica em "Check for Updates" e não consegue verificar vê só "Não foi possível verificar atualizações agora. Tente novamente em alguns minutos".
- **Instalador ainda sendo publicado:** se a Release já existe mas o instalador ainda não foi anexado, a IDE espera em vez de avisar de uma atualização que não dá para baixar.

## v1.0.11 - 27/10/2026

A revisão do agente agora mostra só o que ainda está pendente.

- **Só o que falta decidir:** a lista "Alterações do agente" deixa de mostrar os arquivos que você já commitou. Ela passa a bater com a tela de controle de código-fonte do git: o que o agente mexeu e ainda não foi commitado. Ao commitar, o arquivo sai da lista sozinho, e o **Descartar tudo** nunca mexe em algo que você já aprovou.
- O histórico do que foi commitado continua no git, como sempre.

## v1.0.10 - 27/10/2026

A revisão do agente agora enxerga o que foi alterado por comandos de terminal.

- **Mudanças feitas por terminal aparecem na revisão:** quando o agente altera arquivos com `perl`, `sed`, scripts ou `cat >`, o Claude Code não registra o antes e o depois, e esses arquivos ficavam fora da tela. Agora o AgenteCode usa o git para enxergá-los. A cada novo pedido ao agente ele tira uma foto do projeto (sem mexer no seu índice, nos seus arquivos nem nos seus commits) e compara no fim. Esses arquivos ganham a etiqueta **TERMINAL**, com o diff, os botões **Manter** e **Desfazer** por trecho e o **Descartar tudo** funcionando como nos demais.
- **Conversas que já aconteceram:** sem foto, a comparação é aproximada (etiqueta **TERMINAL ~**): usa o último commit anterior à conversa e só os arquivos mexidos no horário dela, então o que foi commitado no meio não some. Em conversas muito longas a lista pode ficar grande.
- Só vale em pastas com git. Para desligar, use `agentecode.review.terminalChanges: false`.

## v1.0.9 - 26/10/2026

Revisão do que o agente mudou, direto no editor: botões Manter e Desfazer em cada trecho.

- **Use esta versão no lugar da v1.0.8:** a v1.0.8 foi publicada por engano com o conteúdo incompleto (sem a tela nova de revisão). Instale esta, que já traz tudo, direto da sua versão atual.
- **Botões dentro do código:** acima de cada trecho que o agente alterou aparecem **Manter** (verde) e **Desfazer** (vermelho), com as linhas acrescentadas e removidas ao lado. **Desfazer** volta só aquele pedaço e salva o arquivo (o Ctrl+Z também funciona). Com o cursor no trecho, **Alt+Y** mantém e **Alt+N** desfaz. Os números abrem o diff "antes ↔ agora".
- **Tela "Alterações do agente" renovada:** na barra lateral das Sessões do agente, com o resumo `N arquivos +X −Y`, os botões **Aceitar tudo** e **Descartar tudo**, selo de linguagem, ícone de arquivo novo, modificado ou excluído (os mesmos do VS Code), etiquetas NOVO e EXCLUÍDO e números coloridos. A seta de cada arquivo mostra os trechos, e um clique leva até a linha. Quem preferir a lista simples de antes usa `agentecode.review.panel: tree`.
- **Margem do editor e Explorer:** os arquivos que o agente mudou ganham barras coloridas na margem (comparadas com o estado de antes da conversa) e a marca "IA" no Explorer. As alterações também aparecem como "Alterações do agente" no painel de código-fonte (Ctrl+Shift+G), onde basta marcar o repositório uma vez na lista de repositórios.
- **Comparar por turno:** é possível escolher com o que comparar: o início da conversa, antes da última resposta ou antes de um pedido específico.
- **Cores de destaque:** os quatro temas do AgenteCode passaram a ter uma cor de destaque para essas linhas do editor.
- O que foi feito por comandos de terminal continua não aparecendo, e se você mesmo editar o arquivo depois do agente, o **Voltar** também desfaz a sua edição (a tela avisa antes de confirmar).

## v1.0.7 - 26/10/2026

Revisão do que o agente mudou, histórico de uso e custo e sincronização da configuração do Claude.

- **Alterações do agente:** nova seção na barra lateral das Sessões do agente que lista os arquivos que o agente mudou na conversa, com as linhas acrescentadas e removidas. Clique num arquivo para ver a diferença "antes da conversa ↔ agora". Cada arquivo tem **Marcar como revisado** e **Voltar este arquivo** (o estado atual fica guardado e dá para desfazer). O que foi feito por comandos de terminal não aparece.
- **Histórico de uso e custo:** botão no painel "Uso do Claude" (e o comando **AgenteCode: Histórico de uso e custo**) com o gasto estimado por dia, por projeto e por modelo, em 7, 30 ou 90 dias. O valor é estimado pela tabela de preços da API, não é cobrança.
- **Sincronizar também a configuração do Claude (opcional):** no menu do Sync, **Configuração do Claude** leva o `CLAUDE.md` global e os arquivos de `~/.claude/commands`, `agents` e `skills` para o seu Gist secreto. Só texto, e arquivos com chaves ou tokens são pulados. Fica desligado até você ligar.
- **Limites 5h e 7d em verde:** a cor-base dos dois limites passa a ser o verde do contexto, com o degradê para âmbar e vermelho. O tooltip e o painel mostram o horário em que cada limite reinicia.
- **Correção:** **Desfazer a última sincronização** não restaurava os arquivos e agora restaura. O **Voltar arquivos para antes desta resposta** também passa a funcionar em conversas em que o Claude Code grava os caminhos relativos à pasta.

## v1.0.6 - 23/10/2026

Horário de reinício dos limites de uso.

- **Quando o limite reinicia:** na barra de status e no painel, o limite de sessão (5h) mostra o horário do reinício (ex.: "reseta em 2h18 (às 19:08)") e o semanal mostra o dia e a hora (ex.: "ter. às 21:00"), como no Claude Code Desktop.

## v1.0.5 - 22/10/2026

Correção do aviso falso da sincronização.

- **Acabou o aviso "Há configurações mais novas no GitHub" quando não havia nada novo.** Ao abrir a IDE, o AgenteCode comparava só a data do Gist, que muda mesmo com o conteúdo igual (por exemplo, depois de um envio feito por este computador). Agora ele compara o **conteúdo** e só avisa quando as configurações no GitHub são realmente diferentes.
- Quando a data muda mas o conteúdo é o mesmo, a IDE atualiza o registro local em silêncio, e a próxima verificação ao abrir não gasta nem a consulta completa.

## v1.0.4 - 22/10/2026

Sincronização nativa de configurações, atalhos, snippets e extensões via GitHub Gist secreto.

- **Login simples por código no navegador:** Conexão direta com a sua conta do GitHub via OAuth Device Flow, sem a necessidade de gerar ou digitar tokens manualmente.
- **Armazenamento em Gist secreto:** Todas as suas configurações (`settings.json`, `keybindings.json`, snippets e extensões instaladas) são sincronizadas em um Gist da sua própria conta do GitHub.
- **Segurança e privacidade garantidas:** Chaves de API, senhas, tokens e caminhos locais específicos de máquina são filtrados e removidos automaticamente antes do envio.
- **Sincronização automática e resolução de conflitos:** Detecção de alterações com envio automático após alguns segundos de inatividade, verificação silenciosa ao iniciar e detecção inteligente de conflitos com opção de pré-visualização.
- **Cópia de segurança com 1 clique para desfazer:** Cada aplicação de configurações cria um backup local automático dos últimos 10 estados, permitindo desfazer a qualquer momento pelo menu.
- **Guia passo a passo explicativo:** Guia integrado acessível no primeiro uso ou pelo menu **Sync Settings with GitHub...** e pelo comando **AgenteCode: Sincronização - Ver guia**.

## v1.0.3 - 21/10/2026

Barra de uso do Claude com cores que acompanham o consumo.

- **A cor sobe junto com o uso.** Os limites de 5h e 7d e o contexto saem da cor-base e vão aos poucos para o âmbar e o vermelho: base até 50%, âmbar em 75% e vermelho a partir de 90%. Vale na barra de status e no painel. Antes a cor era fixa e trocava de uma vez em 80% ou 90%.
- O limite de 7d agora usa o mesmo azul do 5h por padrão (antes era amarelo). Para voltar, ajuste `claudeUsageBar.colorWeekly7d`.
- As faixas e o degradê podem ser ajustados em `claudeUsageBar.colorGradient`, `colorGradientStart`, `colorGradientAmber` e `colorGradientRed`.
- A extensão **Claude Usage** agora faz parte do AgenteCode, sem baixar nada do Open VSX. As configurações `claudeUsageBar.*` continuam valendo, e se você instalar a extensão avulsa a da IDE se desativa sozinha.

## v1.0.2 - 20/10/2026

Correção da atualização automática.

- **Quem está na v1.0.0 ou v1.0.1 precisa instalar esta versão manualmente, uma única vez:** baixe o instalador desta Release e execute. Nessas duas versões o botão **Restart to Update** fechava a IDE e não instalava nada. A partir da v1.0.2 a atualização automática funciona.
- **Restart to Update** agora fecha a IDE, instala e abre a nova versão sozinho. A janela de progresso da instalação fica visível, e o log fica em `%TEMP%\AgenteCode-update\install.log`.
- Se o instalador não iniciar por algum motivo, a IDE atual é reaberta em vez de você ficar sem ela.
- A barra de progresso do **Download Update** passa a atualizar de forma contínua. Antes ela parecia travada, embora o download estivesse em andamento.

## v1.0.1 - 20/10/2026

Correção na conta do GitHub.

- O item **Sign in with GitHub...** do menu da conta agora **some quando você já está conectado**. Antes ele aparecia sempre e cada clique abria um novo login por código.
- Se ele for acionado por outro caminho com a conta já conectada, a IDE só avisa "Você já está conectado ao GitHub como ..." e não inicia outro login.
- O texto "About ... (v1.0.1)" do menu da engrenagem passa a ler a versão do próprio produto.

## v1.0.0 - 20/10/2026

A primeira versão estável do AgenteCode: uma IDE pensada para trabalhar com agentes, com o Claude Code embutido.

### Atualização dentro da IDE
- A IDE avisa quando há uma versão nova: aparece uma bolinha na engrenagem, no mesmo estilo do VS Code.
- **Check for Updates...** na engrenagem verifica na hora. A verificação automática acontece ao abrir e uma vez por dia, e pode ser desligada em `update.mode`.
- **Download Update** baixa o instalador dentro da IDE, com progresso, e confere o SHA-256 contra o arquivo publicado na Release.
- **Restart to Update** fecha a IDE normalmente, instala e abre a nova versão sozinha. Se algo falhar, a página da versão abre no navegador.
- Depois de atualizar, esta tela de novidades abre uma vez. Para vê-la de novo: **AgenteCode: Mostrar notas da versão**.

### Sessões do agente
- Novo painel **Sessões do agente** na barra lateral direita, ao lado do Claude Code.
- Lista as conversas do projeto, com **busca por texto** dentro delas.
- **Retomar** abre a conversa no Claude Code do painel lateral.
- **Exportar** gera um arquivo Markdown com a conversa, as ferramentas usadas e o resultado de cada uma.
- **Excluir** move a sessão para a Lixeira do Windows, junto com os arquivos auxiliares (tecla `Delete`, seleção múltipla). Sessões em uso ficam protegidas.

### Voltar arquivos (checkpoint)
- Dentro de cada sessão, o botão **Voltar arquivos para antes desta resposta** desfaz o que o agente fez nos arquivos.
- Mostra o que vai mudar, com a diferença de cada arquivo, e pede confirmação.
- Guarda o estado atual antes de voltar: **AgenteCode: Desfazer a última volta de arquivos** desfaz a volta.
- Limites: não desfaz o que foi feito por comandos de terminal, nem volta a conversa.

### Base da IDE
- Quatro temas próprios (Deep Teal, Eficaz, Everforest e One Dark Pro), cada um com a versão Clean, sem divisórias.
- Claude Code embutido, abrindo na barra lateral direita (`Ctrl+L`).
- Extensões pelo Open VSX, sem o Copilot e sem telemetria no núcleo da IDE.
- Menu da engrenagem com a versão e o diálogo Sobre.
