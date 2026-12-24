/* ============================================================
   DADOS DO SITE — edite este arquivo para atualizar o portfólio
   ------------------------------------------------------------
   Textos em dois idiomas: escreva { pt: "...", en: "..." }.
   Se um texto só existir em português, o site usa o PT no EN.
   ============================================================ */

window.SITE_CONFIG = {
  marca: "Cᵢᵢd ₑdᵢₜz",
  papel: {
    pt: "Motion designer & desenvolvedor de ferramentas para After Effects",
    en: "Motion designer & tool developer for After Effects",
  },
  bio: {
    pt: "Trabalho com motion design e desenvolvimento de ferramentas para After Effects. Crio scripts e painéis que resolvem problemas reais do dia a dia — do posicionamento de camadas à organização de presets — sempre com foco em velocidade, segurança e uma interface que não atrapalha.",
    en: "I work with motion design and tool development for After Effects. I build scripts and panels that solve real day-to-day problems — from layer positioning to preset management — always focused on speed, safety and an interface that stays out of the way.",
  },
  email: "nsiideoficial@gmail.com",
  redes: [
    // Preencha com seus links. Deixe a url vazia para esconder.
    { rotulo: "GitHub", url: "https://github.com/Diih-dev" },
    { rotulo: "YouTube", url: "https://www.youtube.com/@IamCiidAep" },
    { rotulo: "Instagram", url: "" },
  ],
};

window.CATEGORIAS = [
  { id: "todos", rotulo: { pt: "Todos", en: "All" } },
  { id: "scripts", rotulo: { pt: "Scripts", en: "Scripts" } },
  { id: "extensoes", rotulo: { pt: "Extensões CEP", en: "CEP Extensions" } },
  { id: "utilitarios", rotulo: { pt: "Utilitários", en: "Utilities" } },
];

window.PROJETOS = [
  {
    id: "flash-layer",
    titulo: { pt: "FlasH LayeR", en: "FlasH LayeR" },
    categoria: "scripts",
    ano: 2026,
    versao: "2.22",
    destaque: true,
    capa: "img/covers/flash-layer.svg",
    video: "video/flash-layer.mp4",
    resumo: {
      pt: "Script para After Effects que cria Nulls (individuais ou em cadeia), sólidos e ajustes com posicionamento e duração inteligentes.",
      en: "An After Effects script that creates nulls (single or chained), solids and adjustment layers with smart positioning and duration.",
    },
    descricao: {
      pt: [
        "FlasH LayeR é um painel dockável em ExtendScript (v2.22), compatível do After Effects CC 2014 até as versões atuais. Ele lê a composição ativa e age nela: sem seleção, cria uma Null no centro da comp com a duração total; com uma ou várias camadas selecionadas, cria uma Null por camada, na posição exata de cada uma, logo acima na pilha e com a duração da seleção.",
        "Os botões +2 e +3 reutilizam exatamente a mesma criação do + Null (mesmo Anchor Point, Position, tempo e pilha), sem ajustes próprios de Transform: só montam a cadeia (null 1 sem pai, null 2 filho do 1, null 3 filho do 2), parenteiam as camadas selecionadas ao último Null e deixam selecionado apenas o Null do topo da pilha. Sólidos e ajustes seguem a seleção, e o painel acompanha o tema claro/escuro do After Effects, fala PT, EN e ES e guarda suas preferências entre sessões.",
      ],
      en: [
        "FlasH LayeR is a dockable ExtendScript panel (v2.22) compatible with After Effects CC 2014 through current versions. It reads the active composition and works on it: with nothing selected it creates a null at the comp center with full duration; with one or more layers selected it creates one null per layer, at each layer's exact position, right above it in the stack and with the selection's duration.",
        "The +2 and +3 buttons reuse the exact same creation routine as + Null (same Anchor Point, Position, timing and stack placement), with no separate Transform tweaks: they only build the chain (null 1 has no parent, null 2 is child of 1, null 3 child of 2), parent the selected layers to the last Null and leave only the topmost Null selected. Solids and adjustments follow the selection, and the panel matches After Effects' light/dark theme, speaks PT, EN and ES and remembers your preferences between sessions.",
      ],
    },
    recursos: {
      pt: [
        "Null adaptativo: 1 para a comp ou 1 por camada selecionada",
        "Botões +2 e +3: 2 ou 3 Nulls em cadeia usando a mesma criação do + Null, com apenas o Null do topo selecionado ao final",
        "Parenteamento sem salto de posição",
        "Sólido e ajuste no lugar certo da pilha",
        "Selecionar todas as camadas e exibir a comp ativa no painel",
        "Painel dockável (ScriptUI) que acompanha o tema claro/escuro do AE",
        "Três idiomas (PT, EN, ES) e preferências salvas entre sessões",
        "Compatível com After Effects CC 2014+",
      ],
      en: [
        "Adaptive null: one for the comp or one per selected layer",
        "+2 and +3 buttons: 2 or 3 chained Nulls using the same creation routine as + Null, leaving only the top Null selected",
        "Parenting without position jumps",
        "Solid and adjustment in the right stack position",
        "Select all layers and show the active comp in the panel",
        "Dockable ScriptUI panel that follows AE's light/dark theme",
        "Three languages (PT, EN, ES) and preferences saved between sessions",
        "Compatible with After Effects CC 2014+",
      ],
    },
    tags: ["After Effects", "ExtendScript", "ScriptUI", "PT/EN/ES"],
    links: [
      {
        tipo: "download",
        url: "arquivos/FlasH_LayeR.jsx",
        rotulo: { pt: "Baixar script (.jsx)", en: "Download script (.jsx)" },
      },
      {
        tipo: "download",
        url: "arquivos/FlasH_LayeR-guia.md",
        rotulo: { pt: "Guia de uso (PT)", en: "User guide (PT)" },
      },
    ],
  },
  {
    id: "label-studio",
    titulo: { pt: "Label Studio", en: "Label Studio" },
    categoria: "extensoes",
    ano: 2026,
    versao: "1.1.0",
    destaque: true,
    capa: "img/covers/label-studio.svg",
    video: "video/label-studio.mp4",
    resumo: {
      pt: "Editor das 16 cores de label do After Effects, com harmonias, temas prontos, gerador criativo e aplicação real na paleta do aplicativo.",
      en: "Editor for After Effects' 16 label colors, with harmonies, ready-made themes, a creative generator and real application to the app palette.",
    },
    descricao: {
      pt: [
        "O Label Studio (v1.1.0) controla os 16 labels de cor da timeline em uma grade 4x4. Clique em uma cor para editar hex, nome e valor; aplique o label nas camadas selecionadas na hora ou gere paletas inteiras com 13 harmonias e 8 estilos, além de controles de criatividade, saturação, luminosidade e contraste.",
        "Como o After Effects não permite alterar as cores por script, o painel grava a paleta direto no arquivo de preferências com o aplicativo fechado — sempre com backup antes e reabrindo o AE no final. Também inclui auto-label por tipo de camada, labels aleatórios, 19 temas prontos e importação/exportação em JSON.",
      ],
      en: [
        "Label Studio (v1.1.0) manages the timeline's 16 color labels in a 4x4 grid. Click a color to edit its hex, name and value; apply that label to selected layers instantly or generate whole palettes with 13 harmonies and 8 styles, plus creativity, saturation, lightness and contrast controls.",
        "Since After Effects doesn't allow script-based color changes, the panel writes the palette straight into the preferences file with the app closed — always backing up first and reopening AE afterwards. It also includes auto-label by layer type, random labels, 19 ready-made themes and JSON import/export.",
      ],
    },
    recursos: {
      pt: [
        "Grade 4x4 com edição de hex, nome, trava e aplicação rápida",
        "13 harmonias e 8 estilos com controles finos",
        "Botões Nova Ideia e Surpresa para gerar paletas",
        "19 temas prontos (neon, pastel, cyberpunk, etc.)",
        "Auto-label por tipo de camada e labels aleatórios",
        "Importar/exportar JSON e backup automático das preferências",
        "Instalador automático (.bat) e compatível com AE CC 2019+",
      ],
      en: [
        "4x4 grid with hex/name editing, lock and quick apply",
        "13 harmonies and 8 styles with fine-tuning controls",
        "New Idea and Surprise buttons to generate palettes",
        "19 ready-made themes (neon, pastel, cyberpunk, etc.)",
        "Auto-label by layer type and random labels",
        "JSON import/export and automatic preferences backup",
        "Automatic installer (.bat) and compatible with AE CC 2019+",
      ],
    },
    tags: ["After Effects", "CEP", "Cores", "UI"],
    links: [
      {
        tipo: "download",
        url: "arquivos/Label-Studio-v1.1.0.zip",
        rotulo: { pt: "Baixar extensão (.zip)", en: "Download extension (.zip)" },
      },
    ],
  },
  {
    id: "text-animator",
    titulo: { pt: "Text Animator", en: "Text Animator" },
    categoria: "extensoes",
    ano: 2026,
    versao: "0.5.0",
    destaque: false,
    capa: "img/covers/text-animator.svg",
    video: "video/text-animator.mp4",
    resumo: {
      pt: "Painel CEP para animar texto no After Effects com presets de entrada, saída, in+out e loops, com preview visual.",
      en: "A CEP panel to animate text in After Effects with in, out, in+out and loop presets, with visual previews.",
    },
    descricao: {
      pt: [
        "O Text Animator é um painel CEP para After Effects que aplica animações de texto por presets, no estilo de um animation composer. Ele traz 35 presets organizados em Entrada, Saída, Ambos (In + Out) e Loops, com direção, duração e escalonamento ajustáveis.",
        "A interface mostra prévias animadas dos presets e aplica a animação na camada de texto selecionada (ou em várias de uma vez). Por baixo, usa Text Animators nativos do After Effects, compatível do CC 2019+ no painel CEP (o motor .jsx acompanha o pacote).",
      ],
      en: [
        "Text Animator is a CEP panel for After Effects that applies text animations through presets, in an animation-composer style. It ships with 35 presets split into In, Out, Both (In + Out) and Loops, with adjustable direction, duration and stagger.",
        "The interface shows animated preset previews and applies the animation to the selected text layer (or several at once). Under the hood it uses native After Effects Text Animators, compatible with CC 2019+ for the CEP panel (the .jsx engine is included in the package).",
      ],
    },
    recursos: {
      pt: [
        "35 presets: Entrada, Saída, Ambos (In+Out) e Loops",
        "Prévia animada de cada preset no painel",
        "Direção, duração e escalonamento ajustáveis",
        "Aplica em uma ou várias camadas de texto (ou cria uma nova)",
        "Limpar animações TX_ criadas pelo script",
        "Temas (Escuro/Glass/Claro), cor de destaque e densidade",
        "Interface em PT/EN/ES, compatível com AE CC 2019+",
      ],
      en: [
        "35 presets: In, Out, Both (In+Out) and Loops",
        "Animated preview for each preset in the panel",
        "Adjustable direction, duration and stagger",
        "Apply to one or multiple text layers (or create a new one)",
        "Clear TX_ animations created by the script",
        "Themes (Dark/Glass/Light), accent color and density",
        "PT/EN/ES interface, compatible with AE CC 2019+",
      ],
    },
    tags: ["After Effects", "CEP", "Texto", "Animação", "PT/EN/ES"],
    links: [
      {
        tipo: "download",
        url: "arquivos/Text-Animator-v0.5.0.zip",
        rotulo: { pt: "Baixar painel (.zip)", en: "Download panel (.zip)" },
      },
      {
        tipo: "download",
        url: "arquivos/Text-Animator-guia.md",
        rotulo: { pt: "Guia (PT)", en: "Guide (PT)" },
      },
    ],
  },
  {
    id: "presets-watch",
    titulo: { pt: "Presets Watch", en: "Presets Watch" },
    categoria: "extensoes",
    ano: 2026,
    versao: "1.0.0",
    destaque: false,
    capa: "img/covers/presets-watch.svg",
    video: "video/presets-watch.mp4",
    resumo: {
      pt: "Extensão que lista, vigia e aplica seus presets .ffx em tempo real, direto de um painel no After Effects.",
      en: "An extension that lists, watches and applies your .ffx presets in real time from a panel inside After Effects.",
    },
    descricao: {
      pt: [
        "O Presets Watch (v1.0.0) encontra automaticamente a pasta de User Presets do After Effects e mostra todos os .ffx organizados em árvore, por pasta de origem. Enquanto o painel está aberto, ele verifica a pasta a cada 1,5 segundo: adicionou, renomeou ou apagou um preset, a lista se atualiza sozinha.",
        "Além de aplicar o preset escolhido nas camadas selecionadas com um clique, ele mantém um PresetsWatch.jsx gerado com a lista atual e funções para consultar e aplicar presets por script. A instalação é automática por .bat, com instalador que preserva suas configurações e opção de reinstalar no logon.",
      ],
      en: [
        "Presets Watch (v1.0.0) automatically finds After Effects' User Presets folder and shows every .ffx in a tree, grouped by its original folder. While the panel is open it checks the folder every 1.5 seconds: add, rename or delete a preset and the list updates by itself.",
        "Besides applying the chosen preset to selected layers in one click, it keeps a generated PresetsWatch.jsx with the current list and functions to query and apply presets from a script. Installation is automatic via .bat, with an installer that preserves your settings and an option to reinstall at logon.",
      ],
    },
    recursos: {
      pt: [
        "Encontra as pastas de presets do AE automaticamente",
        "Lista .ffx em árvore, incluindo subpastas",
        "Atualização automática a cada 1,5 segundo",
        "Aplicar preset nas camadas selecionadas",
        "Gera PresetsWatch.jsx com a lista atual",
        "Idioma (PT/EN/ES), tema, escala e layout salvos entre sessões",
        "Instalador automático (.bat), vigia opcional e AE CC 2019+",
      ],
      en: [
        "Finds AE's preset folders automatically",
        "Lists .ffx in a tree, including subfolders",
        "Automatic refresh every 1.5 seconds",
        "Apply a preset to selected layers",
        "Generates PresetsWatch.jsx with the current list",
        "Language (PT/EN/ES), theme, scale and layout saved between sessions",
        "Automatic installer (.bat), optional watcher and AE CC 2019+",
      ],
    },
    tags: ["After Effects", "CEP", "Presets", "Automação"],
    links: [
      {
        tipo: "download",
        url: "arquivos/Presets-Watch-v1.0.0.zip",
        rotulo: { pt: "Baixar extensão (.zip)", en: "Download extension (.zip)" },
      },
    ],
  },
  {
    id: "ciid-flow-graph",
    titulo: { pt: "Ciid Flow Graph", en: "Ciid Flow Graph" },
    categoria: "extensoes",
    ano: 2026,
    versao: "1.0.0",
    destaque: false,
    capa: "img/covers/ciid-flow-graph.svg",
    video: "video/ciid-flow-graph.mp4",
    resumo: {
      pt: "Editor de curvas Bézier com biblioteca de presets para dar easing aos keyframes selecionados no After Effects.",
      en: "Bezier curve editor with a preset library to ease selected keyframes in After Effects.",
    },
    descricao: {
      pt: [
        "Ciid Flow Graph (v1.0.0) é um painel de edição de curvas Bézier: arraste os pontos para desenhar o easing (com Shift para soltar no quadro), inverta o gráfico em 180° com o botão direito e copie os valores X1/Y1/X2/Y2 de qualquer curva.",
        "A curva é aplicada aos keyframes selecionados ajustando a influência temporal de entrada e saída, e pode ser aplicada automaticamente. A biblioteca de curvas permite salvar, restaurar e excluir presets, inclusive os originais.",
      ],
      en: [
        "Ciid Flow Graph (v1.0.0) is a Bezier curve editing panel: drag the points to shape the easing (hold Shift to detach them from the grid), flip the graph 180° with a right click and copy the X1/Y1/X2/Y2 values of any curve.",
        "The curve is applied to selected keyframes by adjusting their incoming and outgoing temporal influence, and can be applied automatically. The curve library lets you save, restore and delete presets, including the built-in ones.",
      ],
    },
    recursos: {
      pt: [
        "Curva B?zier interativa com valores X1/Y1/X2/Y2",
        "Aplica??o nos keyframes selecionados",
        "Biblioteca de curvas: salvar, restaurar e excluir",
        "C?pia de valores e invers?o de 180?",
        "Aplica??o autom?tica opcional",
        "Instalador autom?tico (.bat) e compat?vel com AE CC 2019+",
      ],
      en: [
        "Interactive Bezier curve with X1/Y1/X2/Y2 values",
        "Applies to selected keyframes",
        "Curve library: save, restore and delete",
        "Copy values and 180? flip",
        "Optional automatic application",
        "Automatic installer (.bat) and compatible with AE CC 2019+",
      ],
    },
    tags: ["After Effects", "CEP", "Curvas Bézier", "Easing"],
    links: [
      {
        tipo: "download",
        url: "arquivos/Ciid-Flow-Graph-v1.0.0.zip",
        rotulo: { pt: "Baixar extensão (.zip)", en: "Download extension (.zip)" },
      },
    ],
  },
  {
    id: "smartrender-pack",
    titulo: { pt: "SmartRender Pack", en: "SmartRender Pack" },
    categoria: "utilitarios",
    ano: 2026,
    versao: "0.2",
    destaque: false,
    capa: "img/covers/smartrender.svg",
    video: "video/smartrender.mp4",
    resumo: {
      pt: "Fila de renderização estilo Adobe Media Encoder para o After Effects, com presets de plataforma, ProRes 4444 com alfa real e instalador para Windows.",
      en: "An Adobe Media Encoder-style render queue for After Effects, with platform presets, ProRes 4444 with real alpha and a Windows installer.",
    },
    descricao: {
      pt: [
        "SmartRender Pack v0.2 (build de 21/12/2026, com correções de erros de renderização): uma fila de renderização no estilo do Adobe Media Encoder para o After Effects. Monte a fila, acompanhe o progresso real e continue trabalhando enquanto o render roda.",
        "A versão atual adiciona presets de plataforma (vertical 9:16, YouTube 1080p/1440p, feed 4:5 e 1:1), ProRes 4444 com alfa real e o painel do After Effects 0.3.2, com escolha de composição, envio rápido e validação de quadros e do arquivo final.",
      ],
      en: [
        "SmartRender Pack v0.2 (21/12/2026 build, with rendering error fixes): an Adobe Media Encoder-style render queue for After Effects. Line up your jobs, follow real progress and keep working while rendering runs.",
        "The current version adds platform presets (vertical 9:16, YouTube 1080p/1440p, feed 4:5 and 1:1), ProRes 4444 with real alpha and the After Effects 0.3.2 panel, with composition selection, quick send and frame/output validation.",
      ],
    },
    recursos: {
      pt: [
        "Fila sequencial com progresso, cancelamento e retry reais",
        "Presets para vertical, YouTube, feed e ProRes 4444 com alfa",
        "Integração com o After Effects pelo painel 0.3.2",
        "Validação de mídia, quadros e arquivo final",
        "Instalador para Windows (x64), ~129 MB",
      ],
      en: [
        "Sequential queue with real progress, cancel and retry",
        "Presets for vertical, YouTube, feed and ProRes 4444 with alpha",
        "After Effects integration through the 0.3.2 panel",
        "Media, frame and final-file validation",
        "Windows installer (x64), ~129 MB",
      ],
    },
    tags: ["After Effects", "Render", "Windows", "Fila", "ProRes"],
    links: [
      {
        tipo: "download",
        url: "https://github.com/Diih-dev/smartrender-pack/releases/download/v0.2/SmartRender-Pack-v0.2-Setup.exe",
        rotulo: { pt: "Baixar instalador (.exe) — 129 MB", en: "Download installer (.exe) — 129 MB" },
      },
      {
        tipo: "link",
        url: "https://github.com/Diih-dev/smartrender-pack/releases/tag/v0.2",
        rotulo: { pt: "Ver no GitHub", en: "View on GitHub" },
      },
    ],
  },
  {
    id: "contador-ae",
    titulo: { pt: "Contador AE", en: "Contador AE" },
    categoria: "scripts",
    ano: 2026,
    versao: "1.4.2",
    destaque: false,
    capa: "img/covers/contador-ae.svg",
    resumo: {
      pt: "Painel ScriptUI para criar contadores animados em camadas de texto no After Effects: número, dinheiro ou tempo.",
      en: "A ScriptUI panel to create animated counters on After Effects text layers: number, money or time.",
    },
    descricao: {
      pt: [
        "Contador AE (v1.4.2) é um painel ScriptUI dockável que cria ou atualiza um contador animado em uma camada de texto. Você define o valor inicial, o valor final e a duração, e o script anima tudo automaticamente.",
        "Funciona em três modos: número, dinheiro e tempo (segundos ou HH:MM:SS), com prefixo/sufixo e formatação. A animação é gerada por expressão com um controle deslizante, então fica fácil ajustar depois.",
      ],
      en: [
        "Contador AE (v1.4.2) is a dockable ScriptUI panel that creates or updates an animated counter on a text layer. You set the start value, end value and duration, and the script animates it automatically.",
        "It works in three modes: number, money and time (seconds or HH:MM:SS), with prefix/suffix and formatting. The animation is driven by an expression with a slider control, so it's easy to tweak later.",
      ],
    },
    recursos: {
      pt: [
        "Modos número, dinheiro e tempo (MM:SS / HH:MM:SS)",
        "Anima por expressão com controle deslizante (fácil de ajustar)",
        "Prefixo, sufixo e separadores decimais/milhar",
        "Cria a camada de texto ou atualiza a selecionada",
        "Botão para inverter o intervalo",
        "Painel dockável (ScriptUI), compatível com After Effects",
      ],
      en: [
        "Number, money and time modes (MM:SS / HH:MM:SS)",
        "Expression-driven animation with a slider control (easy to tweak)",
        "Prefix, suffix and decimal/thousands separators",
        "Creates a text layer or updates the selected one",
        "Button to reverse the range",
        "Dockable ScriptUI panel, compatible with After Effects",
      ],
    },
    tags: ["After Effects", "ExtendScript", "ScriptUI", "Texto"],
    links: [
      {
        tipo: "download",
        url: "arquivos/ContadorAE.jsx",
        rotulo: { pt: "Baixar script (.jsx)", en: "Download script (.jsx)" },
      },
    ],
  },
  {
    id: "smartprecomp",
    titulo: { pt: "SmartPreComp", en: "SmartPreComp" },
    categoria: "scripts",
    ano: 2026,
    versao: "2.3",
    destaque: false,
    capa: "img/covers/smartprecomp.svg",
    video: "video/smartprecomp.mp4",
    resumo: {
      pt: "Pre-compose em um clique: junte layers em uma comp ou crie uma comp por layer, já com nome e duração certos.",
      en: "One-click pre-compose: merge layers into one comp or create one comp per layer, with the right name and duration.",
    },
    descricao: {
      pt: [
        "O SmartPreComp (v2.3) faz o Pre-compose como o comando nativo (Ctrl+Shift+C), mas sem a janela padrão. Ao rodar, você escolhe entre juntar todas as layers em uma única comp ou criar uma comp separada por layer — e o precomp já nasce com nome automático e duração exata do intervalo selecionado.",
        "A janela segue o visual do SmartRender Queue, com idioma em PT/EN/ES, histórico das últimas opções e preferências salvas. O nome automático limpa contadores antigos (+2) e prefixos repetidos (PRE_PRE_) antes de montar o nome final. Funciona como ExtendScript puro, do After Effects CC 2014 até o AE 2026, em Windows e macOS.",
      ],
      en: [
        "SmartPreComp (v2.3) does Pre-compose like the native command (Ctrl+Shift+C), but without the default dialog. When you run it, you choose between merging all layers into a single comp or creating a separate comp per layer — and the precomp is created with an automatic name and the exact duration of the selected range.",
        "The window follows the SmartRender Queue look, with PT/EN/ES language, recent-option history and saved preferences. Automatic naming cleans old counters (+2) and repeated prefixes (PRE_PRE_) before building the final name. It runs as pure ExtendScript, from After Effects CC 2014 through AE 2026, on Windows and macOS.",
      ],
    },
    recursos: {
      pt: [
        "Duas opções: juntar tudo em uma comp ou uma comp por layer",
        "Duração ajustada ao intervalo das layers selecionadas",
        "Nome automático com prefixo PRE_ e pasta _PRECOMPS",
        "Nomes limpos: remove +2/+1 e prefixos repetidos (PRE_PRE_)",
        "Janela em PT/EN/ES com histórico das últimas escolhas",
        "Preferências salvas entre sessões",
        "ExtendScript puro, sem CEP/UXP, AE CC 2014–2026 (Windows e macOS)",
      ],
      en: [
        "Two modes: merge into one comp or one comp per layer",
        "Duration adjusted to the selected layers' time span",
        "Automatic naming with PRE_ prefix and _PRECOMPS folder",
        "Clean names: removes +2/+1 counters and repeated prefixes (PRE_PRE_)",
        "PT/EN/ES window with recent-option history",
        "Preferences saved between sessions",
        "Pure ExtendScript, no CEP/UXP, AE CC 2014–2026 (Windows and macOS)",
      ],
    },
    tags: ["After Effects", "ExtendScript", "ScriptUI", "PT/EN/ES"],
    links: [
      {
        tipo: "download",
        url: "arquivos/SmartPreComp-v2.3.jsx",
        rotulo: { pt: "Baixar script (.jsx)", en: "Download script (.jsx)" },
      },
      {
        tipo: "download",
        url: "arquivos/SmartPreComp-guia.md",
        rotulo: { pt: "Guia rápido (PT)", en: "Quick guide (PT)" },
      },
    ],
  },
];