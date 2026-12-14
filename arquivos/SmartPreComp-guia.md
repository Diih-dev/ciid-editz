# SmartPreComp — guia rápido

Versão 2.3 · After Effects CC 2014 → 2026 · Windows e macOS

## O que faz

É um atalho que faz o *Pre-compose* igual ao comando nativo (`Ctrl+Shift+C`), mas sem abrir a janela dele. Ao rodar, aparece uma janelinha com duas opções:

1. **Juntar todas em UMA comp** → todas as layers selecionadas viram 1 precomp
2. **Uma comp SEPARADA por layer** → cada layer vira um precomp independente

Nos dois modos o script aplica:

- `Move all attributes into the new composition`
- `Adjust composition duration to the time span of the selected layers`

Ou seja: o precomp já nasce com o nome certo e com a **duração exata das layers selecionadas**, não com a duração inteira da composição.

## Uso no dia a dia

1. Selecione uma ou várias layers na Timeline.
2. Aperte o atalho (sugestão: `Ctrl+Alt+Shift+C`).
3. Escolha o idioma no topo da janela: **Português / English / Español**. A janela troca de idioma na hora, sem fechar o AE.
4. Escolha um dos dois modos.
5. Ajuste as opções se quiser (duração, pasta, prefixo).
6. Clique em **OK**. Os precomps já vêm selecionados e nomeados — para renomear, é só digitar.

`Enter` confirma e `Esc` cancela. Com apenas 1 layer selecionada, o modo "juntar" fica desabilitado (os dois modos gerariam o mesmo resultado).

## Idioma e histórico

O seletor de idioma fica no topo, ao lado da quantidade de layers selecionadas. Abaixo aparece a linha **"Último uso"** com data, modo e quantidade.

Todas as escolhas são salvas automaticamente: idioma, modo, duração, pasta e prefixo. O arquivo de preferências fica em:

- **Windows:** `%APPDATA%\SmartPreComp_settings.txt`
- **Mac:** `~/Library/Preferences/SmartPreComp_settings.txt`

O script guarda as 10 execuções mais recentes nesse mesmo arquivo. Na próxima vez, suas últimas escolhas já vêm marcadas.

## Modo instantâneo (sem janela)

Abra o `SmartPreComp.jsx` e altere o bloco `CFG` no início:

```js
showModeDialog: false,
defaultMode: "separate",   // ou "merge"
```

Com `showModeDialog: false`, o script não abre janela e usa sempre o modo escolhido. Como as preferências são salvas, apague `SmartPreComp_settings.txt` para que o `defaultMode` do `CFG` volte a valer.

Dica: crie duas cópias do script, uma para cada modo, e amarre cada uma a um atalho diferente.

## Instalação (uma vez por máquina)

1. Copie `SmartPreComp.jsx` para:

   ```
   C:\Program Files\Adobe\Adobe After Effects <VERSÃO>\Support Files\Scripts\
   ```

2. No After Effects: **File → Scripts → Run Script File...** e selecione o arquivo (teste uma vez).
3. Vá em **Edit → Keyboard Shortcuts...**, busque por `SmartPreComp` em *Scripts* e clique no atalho ao lado do script. Sugestão: `Ctrl+Alt+Shift+C` (não conflita com o `Ctrl+Shift+C` original).
4. Depois de atualizar o script, **reinicie o AE** para o atalho recarregar.

## Novidades da v2.3

A janela agora usa a mesma linguagem visual do **SmartRender Queue**: paleta escura `#181818`, acento laranja `#ff5a1f`, badge quadrado "SP", modos desenhados como linhas da fila, barra lateral laranja no modo selecionado e rodapé estilo status bar.

A lógica segue intacta: 2 modos, PT/EN/ES com reabertura imediata, histórico e últimas opções salvas, correção do início da layer quando o ajuste de duração vem desmarcado e botão Cancelar que fecha na hora.

## Dicas

- No modo **Separado**, funciona com layers em qualquer posição do stack.
- No modo **Juntar**, aceita seleção não contígua.
- O nome vem da layer de cima com o prefixo `PRE_` (ex.: `PRE_Título +2` para 3 layers juntadas).
- O prefixo e o contador nunca se acumulam: usar o plugin num precomp existente mantém `PRE_Título +2`, sem virar `PRE_PRE_Título +2 +1`.
- Outros ajustes (pasta, cor do label, abrir no viewer) ficam no bloco `CFG`.

## Compatibilidade

After Effects **CC 2014 (13.x) até AE 2026 (26.x)**, Windows ou macOS. ExtendScript puro (ES3): sem UXP, sem CEP e sem dependências externas.
