# FlasH LayeR — Guia rápido

Script ExtendScript (`.jsx`) para automatizar camadas no After Effects, compatível do **CC 2014 (13.0)** até as versões atuais.

Arquivo do script: `FlasH_LayeR.jsx`

> **v2.13:** o botão `+ Camera 3D` foi removido do painel.
> **v2.14 – v2.22:** botões `+2` e `+3` ao lado de `+ Null`: reutilizam **exatamente a mesma função de criação do `+ Null`** (mesmo Anchor Point, Position, tempo e pilha), sem ajustes de Transform próprios. Depois fazem apenas a cadeia (null 1 = None, null 2 → null 1, null 3 → null 2) e parenteiam todas as camadas selecionadas ao **último** Null. A pilha fica com os Nulls acima da camada original (ex.: Null 52, Null 53, Null 54, render) e, ao final, **apenas o Null do topo (Null 52) fica selecionado**. O botão `+ Null` não foi alterado.

---

## O que ele faz

### Camadas
- **Null** (botão único, adaptativo):
  - **Nenhuma camada selecionada**: cria 1 Null (`CTRL_<nome da comp>`) no centro da comp, com a duração total.
  - **Uma camada selecionada**: cria 1 Null na posição exata dela, logo acima dela na pilha, com a duração da camada (`CTRL_<nome da camada>`).
  - **Várias camadas selecionadas**: cria **1 Null por camada**, cada um na posição da sua camada e com a duração dela.
  - Se a seleção for 3D (incluindo câmeras e luzes), os Nulls também são criados em 3D.
- **Parentear ao novo Null**: checkbox que vale para o botão Null. Marcado: as camadas são vinculadas aos Nulls criados. Desmarcado: apenas cria os Nulls, sem vínculo.
- **Sólido**: cria um sólido preto do tamanho da composição.
- **Ajuste**: cria uma camada de ajuste.
- **Selecionar todas**: seleciona todas as camadas da composição ativa.
- **Comp ativa**: o painel mostra o nome e as dimensões da comp em uso e sempre executa as ações nela.
- **Ordem na pilha**: Null, sólido e ajuste são inseridos **imediatamente acima da primeira camada selecionada** (não no topo absoluto). Sem seleção, são inseridos no topo.
- **Parent sem salto**: o Null é posicionado antes de receber os filhos, para que as camadas parenteadas não mudem de lugar. Se alguma não puder ser vinculada, o script avisa.

### Interface
- Cabeçalho com o nome **FlasH LayeR** em destaque (40 px): **FlasH** em vermelho e **LayeR** na cor de texto do tema (branco no escuro, preto no claro), na fonte **Bacalisties**.
- Se a fonte Bacalisties não estiver instalada, o script usa Arial em negrito automaticamente.
- **Cores integradas ao After Effects**: o painel lê a luminosidade da interface e acompanha o tema claro ou escuro do aplicativo, ajustando fundos, textos e destaques. Ao mudar a luminosidade em **Preferências > Aparência**, basta clicar no painel para as cores serem atualizadas.
- Área com a **comp ativa** (nome e dimensões).
- Botões organizados na seção **Criar camadas**.
- Dicas (tooltips) ao passar o mouse sobre os botões e opções.
- Botões de idioma no topo: **PT**, **EN** e **ES**, com o ativo destacado.
- Janela redimensionável; como painel dockável, acompanha o espaço disponível.
- **Preferências salvas**: o estado do checkbox e o idioma são gravados e restaurados mesmo após fechar o After Effects ou trocar de projeto.

### Duração das camadas criadas
- **Sem camada selecionada**: a nova camada usa a duração total da composição.
- **Com camada(s) selecionada(s)**: a nova camada usa o intervalo da seleção, do inPoint ao outPoint.
- Com várias camadas selecionadas, é usado o intervalo que cobre todas elas.

Todas as ações usam grupos de desfazer (`Ctrl+Z` / `Cmd+Z` funciona normalmente).

---

## Instalação

### Opção 1 — Rodar direto (mais simples)
1. Copie `FlasH_LayeR.jsx` para qualquer pasta.
2. No After Effects: **File > Scripts > Run Script File...**
3. Selecione o arquivo.

### Opção 2 — Instalar no menu de scripts
Copie o arquivo para a pasta de scripts do After Effects:

- **Windows:** `C:\Program Files\Adobe\Adobe After Effects <versão>\Support Files\Scripts\`
- **macOS:** `/Applications/Adobe After Effects <versão>/Scripts/`

Depois abra em **File > Scripts > FlasH_LayeR.jsx**.

### Opção 3 — Painel dockável
Copie o arquivo para:

- **Windows:** `...\Support Files\Scripts\ScriptUI Panels\`
- **macOS:** `.../Scripts/ScriptUI Panels/`

Reinicie o After Effects e abra em **Window > FlasH_LayeR.jsx**. O painel pode ser encaixado junto com os demais.

> Em versões mais novas, pode ser necessário permitir scripts nas preferências:
> **Edit > Preferences > Scripting & Expressions > Allow Scripts to Write Files and Access Network**.
> Este script não grava arquivos nem acessa a rede, então normalmente não precisa dessa opção.

---

## Como usar

1. Abra um projeto e selecione uma composição na timeline.
2. Abra o script. O painel mostra a **comp ativa** (nome e dimensões) e sempre age nela.
3. Use os botões do painel. As ações de camada atuam na **composição ativa**.

Fluxo comum:

- Selecionar uma ou mais camadas e clicar em **+ Null**: o botão decide automaticamente entre 1 Null ou 1 Null por camada.
- Marcar ou desmarcar **Parentear ao novo Null** conforme necessário — a escolha fica salva para a próxima sessão.
- Criar sólido ou ajuste conforme necessário.

### Idiomas

- Use os botões no topo do painel: **PT**, **EN** ou **ES**. O idioma ativo aparece entre colchetes, por exemplo `[EN]`.
- A troca é imediata e atualiza botões, títulos das seções, tooltips, avisos de erro, o texto da comp vazia e os nomes das camadas criadas depois da troca.
- O idioma escolhido fica salvo junto com o estado do checkbox e é restaurado mesmo depois de fechar o After Effects.
- O nome **FlasH LayeR** e o prefixo `CTRL_` permanecem iguais em todos os idiomas.

### Preferências persistidas

- Arquivo: `settings.txt` dentro da pasta de dados do usuário, em `FlasH_LayeR/`.
  - Windows: `%APPDATA%\FlasH_LayeR\settings.txt`
  - macOS: `~/Library/Application Support/FlasH_LayeR/settings.txt`
- São gravados: idioma selecionado (`lang`) e estado do checkbox de parent (`parent`).
- A gravação acontece ao alterar o checkbox, trocar o idioma ou fechar o painel.
- Se o After Effects bloquear a escrita de arquivos, o script continua funcionando e mantém as escolhas apenas durante a sessão.

---

## Compatibilidade

- After Effects CC 2014 (13.0) até a versão atual.
- Usa somente APIs ExtendScript disponíveis desde o CC 2014.
- Não usa `let`, `const`, arrow functions, template strings ou recursos modernos.
- Textos do script estão em ASCII (PT / EN / ES) para evitar problemas de codificação no ExtendScript.

---

## Solução de problemas

- **"Abra ou selecione uma composicao"**: clique na timeline de uma composição antes de usar os botões.
- **Câmeras ou luzes não foram parenteadas**: elas **aceitam parent normalmente** no After Effects. Se o ícone de pick whip não aparece, clique com o botão direito no cabeçalho da Timeline e ative **Columns > Parent & Link**.
- **A camada nova foi para o topo da pilha**: confirme que a camada desejada estava selecionada antes de clicar no botão — sem seleção, o script insere no topo.
- **Aviso de "algumas camadas não foram vinculadas"**: verifique se essas camadas estão bloqueadas (cadeado) na Timeline.
- **Trabalho em 3D**: câmeras, luzes e layers 3D são detectados automaticamente; o Null é criado em 3D com posição X/Y/Z.
- **O painel não aparece em Window**: confirme que o arquivo está em `Scripts/ScriptUI Panels/` e reinicie o AE.