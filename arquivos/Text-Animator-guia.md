# Text Animator — v0.5 (protótipo + painel CEP)

Script ExtendScript (`.jsx`) de animação de texto para o After Effects, no mesmo espírito do `FlasH_LayeR.jsx`: um arquivo, sem instalação de plugin, compatível do **CC 2014** até as versões atuais.

Arquivo do motor standalone: `TextAnimator.jsx`

Painel CEP com previews: pasta `Text Animator/` (veja a seção **Painel CEP** mais abaixo).

Organizado em **Entrada (In)**, **Saída (Out)**, **Ambos (In + Out)** e **Loops**, no estilo do Animation Composer.

---

## O que ele faz

- Anima a **camada de texto selecionada** ou cria uma nova camada com o texto digitado no painel.
- Se **várias camadas de texto** estiverem selecionadas, o painel CEP aplica o preset em todas (o standalone aplica em uma).
- **35 presets** divididos em 4 categorias (veja abaixo).
- **Direção** por preset de deslocamento: para cima, para baixo, para esquerda ou para direita.
- **Duração** e **escalonamento** ajustáveis: 0% anima tudo junto, 100% distribui as letras ao longo da duração.
- Botão **Limpar animações TX_** remove apenas o que este script criou.
- Tudo dentro de grupo de desfazer (`Ctrl+Z` / `Cmd+Z`).

---

## Presets

### Entrada (In) — 12
| Preset | Efeito |
|---|---|
| Fade In | opacidade |
| Slide In | opacidade + deslocamento |
| Rise In | deslocamento maior |
| Drop In | deslocamento maior |
| Scale In | escala de 0% a 100% |
| Pop In | escala com quique |
| Spin In | rotação |
| Blur In | desfoque + deslocamento |
| Tracking In | espaçamento fecha |
| Bounce In | deslocamento com quique |
| Random In | entrada em ordem aleatória |
| Typewriter In | letras aparecem uma a uma |

### Saída (Out) — 10
| Preset | Efeito |
|---|---|
| Fade Out | opacidade |
| Slide Out | opacidade + deslocamento |
| Scale Out | escala de 100% a 0% |
| Pop Out | escala com quique |
| Spin Out | rotação |
| Blur Out | desfoque + deslocamento |
| Tracking Out | espaçamento abre |
| Bounce Out | deslocamento com quique |
| Random Out | saída em ordem aleatória |
| Typewriter Out | letras somem em backspace |

> A saída é **ancorada no `outPoint`** da camada: termina exatamente no fim dela.

### Ambos (In + Out) — 9
| Preset | Efeito |
|---|---|
| Fade In + Out | opacidade |
| Slide In + Out | deslocamento (passa direto) |
| Scale In + Out | escala |
| Pop In + Out | escala com quique |
| Spin In + Out | rotação |
| Blur In + Out | desfoque + deslocamento |
| Tracking In + Out | espaçamento |
| Bounce In + Out | deslocamento com quique |
| Typewriter In + Out | aparece e some em backspace |

> Cada preset "Ambos" cria **dois animators**: `TX_<id>_in` e `TX_<id>_out`. Ele é uma **transição completa da camada**: a entrada começa no `inPoint`, o texto fica visível e a saída termina no `outPoint`. Em camadas curtas, cada fase ocupa no máximo metade do tempo para as duas não se sobreporem.

### Loops — 4
| Preset | Efeito |
|---|---|
| Wave | letras oscilam na vertical |
| Glitch | jitter horizontal + flicker |
| Pulse | escala pulsa entre 90% e 100% |
| Wobble | rotação oscila |

> Loops continuam animando enquanto a camada existir. Para limitar, ajuste o `outPoint` ou faça bake (não incluído).

---

## Painel CEP (Text Animator)

Pasta: `Text Animator/`

O painel usa o mesmo motor do `TextAnimator.jsx` como host ExtendScript e adiciona uma interface HTML com **miniaturas animadas** e preview grande de cada preset, no estilo do Animation Composer.

**O que o painel adiciona**

- Abas **Todos / In / Out / Ambos / Loops** com contagem.
- Grade de cards com preview em hover e preview grande que se repete.
- Controles de direção, duração, stagger e texto.
- Botões **Aplicar preset** e **Limpar TX_**.
- Aplicação em **todas as camadas de texto selecionadas**.
- Interface em **PT / EN / ES** (preferência salva em `localStorage`).
- **Aparência personalizável**: temas Escuro, Glass e Claro, 5 cores de destaque e densidade Confortável/Compacta.
- **Layout responsivo**, de 300×400 até telas grandes.
- Indicador da composição ativa e da camada selecionada.

**Requisitos**

- After Effects **CC 2019 ou superior** (CEP 9). O standalone continua valendo para CC 2014+.
- Windows para os instaladores `.bat`/`.ps1`; em macOS copie a pasta manualmente.

**Instalação**

1. Execute `Text Animator/INSTALAR.bat` (ou `INSTALAR_E_REINICIAR.bat`).
2. O instalador copia para `%APPDATA%\Adobe\CEP\extensions\Text Animator` e ativa `PlayerDebugMode=1` em CSXS.9–13.
3. Reinicie o AE e abra em **Window > Extensions > Text Animator**.

Pacote pronto para distribuir: `Text Animator v0.5.0.zip` na raiz do projeto (contém a pasta `Text Animator` com manifesto, painel, host e instaladores).

**Arquivos**

| Arquivo | Função |
|---|---|
| `CSXS/manifest.xml` | manifesto CEP |
| `client/index.html` | interface |
| `client/style.css` | visual |
| `client/data.js` | presets e traduções |
| `client/app.js` | previews e chamadas ao host |
| `client/CSInterface.js` | biblioteca CEP |
| `host/index.jsx` | motor + ponte `ta_getEnv`, `ta_apply`, `ta_clean` |
| `LEIA-ME.txt` | manual do painel |

**Sobre os previews**

As miniaturas são **aproximações em CSS/Web Animations**, não frames renderizados pelo AE. Elas mostram estilo, direção e ritmo, mas o resultado final deve ser conferido na timeline. O preview grande repete presets de In/Out/Both e mantém loops contínuos. Em Both, o preview reproduz a transição inteira: entrada, pausa e saída.

Os IDs dos presets no cliente e no host são idênticos (35/35, verificados por script), e o host retorna `mode` (`live` ou `keyframes`) para o painel informar se o Expression Selector funcionou.

**Aparência**

O botão de engrenagem no topo abre as opções visuais:

- **Tema**: Escuro, Glass ou Claro. O Glass usa superfícies translúcidas, brilho e, quando o Chromium do CEP suporta `backdrop-filter`, desfoque real de fundo. No CEP 9 (Chromium 61) o vidro aparece translúcido, sem blur, mas mantém o brilho.
- **Cor de destaque**: azul, violeta, turquesa, âmbar e rosa. Muda botões, abas, brilhos e seleção.
- **Densidade**: Confortável ou Compacto. O Compacto reduz espaços e mostra mais presets.

As preferências ficam em `localStorage` e voltam ao reabrir o painel. O layout se adapta ao tamanho da janela: funciona de **300×400** até telas grandes; abaixo de **500 px de altura** a página inteira rola para nada ficar cortado.

---

## Direção

A direção agora significa **para onde o texto se move**:

- **Entrada**: o texto começa do lado oposto e viaja na direção escolhida.
- **Saída**: o texto viaja na direção escolhida.
- **Ambos**: entra e sai na mesma direção (passa direto), começando no início da camada e terminando no `outPoint`.

Presets puramente de opacidade/escala/rotação/tracking, além dos loops (Wave, Glitch, Pulse, Wobble), ignoram a direção.

---

## Como funciona

O script usa **Text Animators** nativos do After Effects (render normal, sem plugin C++) e, para cada "faixa" da animação, aplica um **Expression Selector** com uma expressão avaliada **por caractere**:

- `textIndex` decide o atraso de cada letra.
- `textTotal` ajusta a distribuição conforme o texto real.
- A expressão retorna 0–100, que é a intensidade do animator naquele caractere.

Modos internos:

- **Entrada**: a intensidade vai de 100 (efeito total) a 0 ao longo da janela.
- **Saída**: a intensidade vai de 0 a 100, terminando no `outPoint`.
- **Ambos**: duas faixas independentes — entrada no início da camada e saída no fim. Em camadas curtas, o script limita cada fase à metade da duração para elas não se sobreporem.
- **Loops**: senoide contínua (Wave/Pulse/Wobble) ou hash pseudoaleatório por frame (Glitch).

A expressão usa `time - inPoint`, então a animação acompanha a camada quando você a move no tempo. Se o After Effects recusar o Expression Selector em alguma versão, o script cai automaticamente para um **Range Selector com keyframes** e avisa no status (`live` ou `keyframes`).

MatchNames usados (confirmados nos presets oficiais do CC 2019):

- `ADBE Text Animator` / `ADBE Text Animator Properties`
- `ADBE Text Expressible Selector` / `ADBE Text Expressible Amount`
- `ADBE Text Percent Start` / `End` / `Offset`
- `ADBE Text Levels Max Ease` / `Min Ease`
- `ADBE Text Range Type2`

---

## Instalação

### Opção 1 — Rodar direto
1. No After Effects: **File > Scripts > Run Script File…**
2. Selecione `TextAnimator.jsx`.

### Opção 2 — Menu de scripts
Copie para a pasta de scripts:

- **Windows:** `C:\Program Files\Adobe\Adobe After Effects <versão>\Support Files\Scripts\`
- **macOS:** `/Applications/Adobe After Effects <versão>/Scripts/`

Depois abra em **File > Scripts > TextAnimator.jsx**.

### Opção 3 — Painel dockável
Copie para `...\Support Files\Scripts\ScriptUI Panels\` e reinicie o After Effects. Abra em **Window > TextAnimator.jsx**.

---

## Como usar

1. Abra uma composição.
2. Escolha a **categoria** (Entrada, Saída, Ambos, Loops) e o **preset**.
3. Ajuste a **direção** (quando aplicável), a **duração** e o **escalonamento**.
4. Faça uma das duas coisas:
   - selecione **uma camada de texto** e clique em **Criar animação**; ou
   - deixe o campo de texto preenchido e clique em **Criar animação** sem seleção (cria a camada).
5. Para refazer, clique de novo: os animators `TX_` anteriores são removidos antes de criar os novos.

> O status mostra o preset, a duração, o modo (`live`/`keyframes`) e se a camada foi criada.

---

## Limites desta versão

- É um **protótipo**: validado por teste de lógica com mock da API, checagem de sintaxe e preview no navegador, mas ainda **não executado dentro do After Effects**. Faça um teste com um projeto descartável antes de usar em produção.
- Os previews do painel CEP são aproximações; não substituem a renderização do AE.
- O painel CEP exige AE CC 2019+ (CEP 9) e vai de 300×400 até telas grandes. O `TextAnimator.jsx` standalone continua compatível com CC 2014+.
- O desfoque do tema Glass depende de `backdrop-filter`; no CEP 9 o tema fica translúcido, sem blur.
- A animação é **live** (expressão): editar o texto mantém a animação, mas expressões são recalculadas por frame. Para muitos caracteres, prefira durações curtas ou o modo keyframes.
- **Loops** (Wave, Glitch, Pulse, Wobble) não têm fim e continuam animando.
- Se o Expression Selector falhar, o fallback por keyframes faz uma varredura simples — presets de loop/bounce/random perdem o comportamento característico.
- Não há **bake** automático de expressão em keyframes nesta versão.
- O painel ScriptUI do standalone não tem previews nem i18n; a interface HTML do painel CEP tem PT/EN/ES.
- Não exporta `.ffx` nem MOGRT.

---

## Próximos passos sugeridos

1. ~~**Painel CEP** (mesmo padrão do `Label Studio`/`Presets Watch`): UI em HTML com preview da animação e o motor `.jsx` como host.~~ **Feito na v0.5.**
2. **Presets em JSON** (categoria, preset, direção, duração, escalonamento) com aplicar/editar/criar.
3. **Bake** opcional de expressão para keyframes, para render em lote.
4. ~~Tema do painel~~ **Feito na v0.5: Escuro, Glass e Claro, 5 acentos e densidade.**
5. Integração com o **SmartRender** para gerar variações em lote.
