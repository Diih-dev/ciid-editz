/**
 * ============================================================================
 *  SmartPreComp.jsx  -  "Pre-compose de um clique" para edição
 * ============================================================================
 *
 *  Baseado na opção da captura de tela do diálogo nativo:
 *    "Move all attributes into the new composition - use this option to place
 *     the currently selected layers together into a new intermediate
 *     composition. Adjust composition duration to the time span of the
 *     selected layers"
 *
 *  NOVO: ao rodar, uma janelinha pergunta qual dos dois modos usar:
 *    - "Juntar todas em UMA comp"  -> comportamento original
 *    - "Uma comp SEPARADA por layer" -> um precomp independente por layer
 *
 *  v2.1: seletor de idioma na janela (Portugues / English / Espanol) e
 *  memorizacao das ultimas opcoes usadas. Tudo fica salvo em:
 *    <pasta de preferencias do usuario>/SmartPreComp_settings.txt
 *  A janela mostra o "Ultimo uso" e guarda as 10 execucoes mais recentes.
 *
 *  O que faz de diferente do Pre-compose padrão (Ctrl+Shift+C):
 *    - NÃO abre o diálogo nativo: cria com nome automático.
 *    - Reproduz o checkbox "Adjust composition duration to the time span of
 *      the selected layers": o precomp nasce com a duração do intervalo das
 *      layers, não com a duração inteira do comp principal.
 *    - Organiza os precomps numa pasta "_PRECOMPS" no painel do projeto.
 *    - Aceita seleção não contígua (no modo "juntar").
 *
 *  INSTALAÇÃO
 *    1. Copie este arquivo para:
 *       C:\Program Files\Adobe\Adobe After Effects <versão>\Support Files\Scripts\
 *    2. No AE: File > Scripts > Run Script File... (teste uma vez).
 *    3. Para virar atalho:
 *       Edit > Keyboard Shortcuts... > procure por SmartPreComp em "Scripts"
 *       > clique no atalho desejado > OK.
 *       Sugestão: Ctrl+Alt+Shift+C (deixa o Ctrl+Shift+C original livre).
 *
 *  USO
 *    Selecione uma ou mais layers no Timeline e aperte o atalho.
 *    Escolha "Juntar" ou "Separado" na janelinha.
 *
 *  COMPATIBILIDADE: AE CC 2014 (13.x) ate AE 2026 (26.x), Windows e Mac.
 *  Usa apenas API ExtendScript disponivel desde o CS6:
 *    - LayerCollection.precompose()  (equivalente ao comando nativo 2071)
 *    - AVItem.duration (read/write para CompItem desde o CS6)
 *    - Layer.moveToBeginning() / moveAfter()  (index é somente-leitura)
 *    - Fallback: "Trim Comp to Work Area" = comando 2360 (estavel 2014->2025)
 *  ExtendScript puro (ES3): sem dependencias, sem UXP, sem CEP.
 * ============================================================================
 */

(function () {
  // ---------------------------------------------------------------------------
  // CONFIGURAÇÃO - mexa aqui uma vez e o time inteiro usa sempre o mesmo padrão
  // ---------------------------------------------------------------------------
  var CFG = {
    prefix: "PRE_",                  // prefixo do nome do precomp
    stripFileExtension: true,        // "cena.mov" -> "cena"
    limitName: 31,                   // limite de caracteres do AE

    // Janelinha de escolha do modo
    showModeDialog: true,            // false = nunca pergunta (usa defaultMode)
    defaultMode: "merge",            // "merge" (juntar) | "separate" (um por layer)

    // Equivale ao checkbox da captura:
    // "Adjust composition duration to the time span of the selected layers"
    adjustDurationToSelection: true,

    moveAllAttributes: true,         // "Move all attributes into the new composition"
    singleLayerLeaveAttributes: false, // se true, 1 layer usa "Leave all attributes"

    organizeInFolder: true,          // cria/usa pasta no painel do projeto
    folderName: "_PRECOMPS",
    labelColor: 5,                   // 0 = sem cor, 1..16 = cores dos Labels

    mergeNonContiguous: true,        // só vale no modo "juntar"
    openInViewer: false,             // true = abre o precomp depois de criar
    showSuccessAlert: false          // true = mostra confirmação final
  };

  // ---------------------------------------------------------------------------
  // PERSISTENCIA E IDIOMA
  // Guarda as ultimas opcoes usadas em um arquivo de preferencias do usuario.
  // Nao depende de JSON (o ExtendScript antigo nao tem objeto JSON nativo).
  // ---------------------------------------------------------------------------
  var SETTINGS_FILE = null;
  try {
    if (typeof Folder !== "undefined" && Folder.userData) {
      SETTINGS_FILE = new File(Folder.userData.fsName + "/SmartPreComp_settings.txt");
    }
  } catch (eS) {}
  if (!SETTINGS_FILE) {
    try { SETTINGS_FILE = new File("~/SmartPreComp_settings.txt"); } catch (eS2) {}
  }

  var STATE = {
    lang: 0,                       // 0 = Portugues, 1 = English, 2 = Espanol
    mode: CFG.defaultMode,
    adjust: CFG.adjustDurationToSelection,
    folder: CFG.organizeInFolder,
    prefix: CFG.prefix,
    history: []                    // ultimas execucoes: "data|modo|quantidade"
  };

  function enc(v) { try { return encodeURIComponent(String(v)); } catch (e) { return String(v); } }
  function dec(v) { try { return decodeURIComponent(v); } catch (e) { return v; } }

  function loadState() {
    try {
      if (!SETTINGS_FILE || !SETTINGS_FILE.exists) return;
      SETTINGS_FILE.open("r");
      var txt = SETTINGS_FILE.read();
      SETTINGS_FILE.close();
      var lines = txt.split("\n");
      var temPrefixo = false;
      for (var i = 0; i < lines.length; i++) {
        var pos = lines[i].indexOf("=");
        if (pos < 0) continue;
        var k = lines[i].substring(0, pos);
        var v = lines[i].substring(pos + 1);
        if (k === "lang") STATE.lang = parseInt(v, 10) || 0;
        else if (k === "mode") STATE.mode = (v === "separate") ? "separate" : "merge";
        else if (k === "adjust") STATE.adjust = (v === "1");
        else if (k === "folder") STATE.folder = (v === "1");
        else if (k === "prefix") { STATE.prefix = dec(v); temPrefixo = true; }
        else if (k === "history") STATE.history.push(dec(v));
      }
      if (STATE.lang < 0 || STATE.lang > 2) STATE.lang = 0;
      // Prefixo vazio e uma escolha valida ("sem prefixo"). So usa o padrao
      // quando a preferencia ainda nao existe (primeira execucao).
      if (!temPrefixo) STATE.prefix = CFG.prefix;
      while (STATE.history.length > 10) STATE.history.shift();
    } catch (e) {
      log("Nao foi possivel ler as preferencias: " + e.toString());
    }
  }

  function saveState() {
    try {
      if (!SETTINGS_FILE) return;
      var out = [];
      out.push("lang=" + STATE.lang);
      out.push("mode=" + STATE.mode);
      out.push("adjust=" + (STATE.adjust ? "1" : "0"));
      out.push("folder=" + (STATE.folder ? "1" : "0"));
      out.push("prefix=" + enc(STATE.prefix));
      for (var i = 0; i < STATE.history.length; i++) {
        out.push("history=" + enc(STATE.history[i]));
      }
      SETTINGS_FILE.open("w");
      SETTINGS_FILE.write(out.join("\n"));
      SETTINGS_FILE.close();
    } catch (e) {
      log("Nao foi possivel salvar as preferencias: " + e.toString());
    }
  }

  function applyState() {
    CFG.prefix = STATE.prefix;
    CFG.defaultMode = STATE.mode;
    CFG.adjustDurationToSelection = STATE.adjust;
    CFG.organizeInFolder = STATE.folder;
  }

  function addHistory(mode, count) {
    var d = new Date();
    function two(n) { return (n < 10 ? "0" : "") + n; }
    var stamp = two(d.getDate()) + "/" + two(d.getMonth() + 1) + " " +
                two(d.getHours()) + ":" + two(d.getMinutes());
    STATE.history.unshift(stamp + "|" + mode + "|" + count);
    while (STATE.history.length > 10) STATE.history.pop();
  }

  loadState();
  applyState();

  // ---------------------------------------------------------------------------
  // TEXTOS POR IDIOMA  [0] Portugues  [1] English  [2] Espanol
  // ---------------------------------------------------------------------------
  var STR = {
    subtitle:      ["Pre-compose com duracao ajustada", "Smart pre-compose with adjusted duration", "Pre-compose con duracion ajustada"],
    selected1:     ["1 layer selecionado", "1 selected layer", "1 capa seleccionada"],
    selectedN:     ["N layers selecionados", "N selected layers", "N capas seleccionadas"],
    langLabel:     ["Idioma:", "Language:", "Idioma:"],
    lastUsed:      ["Ultimo uso: ", "Last used: ", "Ultimo uso: "],
    noHistory:     ["primeira execucao", "first run", "primera ejecucion"],
    modeTitle:     ["MODO DE PRE-COMPOSICAO", "PRE-COMPOSE MODE", "MODO DE PRE-COMPOSICION"],
    mergeTitle:    ["Juntar todas em UMA comp", "Merge all into ONE comp", "Unir todo en UNA comp"],
    mergeDesc:     ["As N layers viram um unico precomp.", "All N layers become a single precomp.", "Las N capas se convierten en un unico precomp."],
    sepTitle:      ["Uma comp SEPARADA por layer", "Separate comp PER layer", "Una comp SEPARADA por capa"],
    sepDesc:       ["N precomps, um por layer.", "N precomps, one per layer.", "N precomps, uno por capa."],
    sepDesc1:      ["1 precomp independente para a layer.", "1 independent precomp for the layer.", "1 precomp independiente para la capa."],
    mergeOne:      ["Mesmo resultado do modo 02 com apenas 1 layer.", "Same as mode 02 when only 1 layer is selected.", "Igual que el modo 02 con solo 1 capa."],
    optTitle:      ["OPCOES", "OPTIONS", "OPCIONES"],
    optDur:        ["Ajustar duracao ao intervalo das layers", "Adjust duration to the layers time span", "Ajustar duracion al intervalo de capas"],
    optFolder:     ["Organizar em ", "Organize in ", "Organizar en "],
    prefix:        ["Prefixo:", "Prefix:", "Prefijo:"],
    prefixHint:    ["ate 24 caracteres - vazio = sem prefixo", "up to 24 chars - empty = no prefix", "hasta 24 caracteres - vacio = sin prefijo"],
    hint:          ["Enter = aplicar    Esc = cancelar", "Enter = apply    Esc = cancel", "Enter = aplicar    Esc = cancelar"],
    cancel:        ["Cancelar", "Cancel", "Cancelar"],
    ok:            ["OK", "OK", "OK"],
    modeMerge:     ["Juntar", "Merge", "Unir"],
    modeSep:       ["Separado", "Separate", "Separado"],
    layerShort:   ["layers", "layers", "capas"],
    noComp:        ["Selecione uma composicao no painel do projeto antes de rodar o Smart Pre-Comp.", "Select a composition in the Project panel before running Smart Pre-Comp.", "Seleccione una composicion en el panel Proyecto antes de ejecutar Smart Pre-Comp."],
    noLayers:      ["Selecione pelo menos uma layer no Timeline.", "Select at least one layer in the Timeline.", "Seleccione al menos una capa en la linea de tiempo."],
    nonContig:     ["As layers selecionadas nao estao consecutivas no Timeline.\nSelecione um bloco continuo ou ative mergeNonContiguous no script.", "The selected layers are not consecutive in the Timeline.\nSelect a continuous block or enable mergeNonContiguous in the script.", "Las capas seleccionadas no son consecutivas en la linea de tiempo.\nSeleccione un bloque continuo o active mergeNonContiguous."],
    doneTitle:     ["Smart Pre-Comp concluido:", "Smart Pre-Comp complete:", "Smart Pre-Comp completado:"],
    doneBody:      [" precomp(s) criado(s).", " precomp(s) created.", " precomp(s) creado(s)."],
    errTitle:      ["Smart Pre-Comp encontrou um problema:\n", "Smart Pre-Comp ran into a problem:\n", "Smart Pre-Comp encontro un problema:\n"],
    errLine:       [" (linha ", " (line ", " (linea "],
    errTip:        ["\n\nDica: unlock as layers selecionadas e tente novamente.", "\n\nTip: unlock the selected layers and try again.", "\n\nConsejo: desbloquee las capas seleccionadas e intente de nuevo."]
  };

  function t(key) {
    var a = STR[key];
    if (!a) return key;
    var i = STATE.lang;
    if (i < 0 || i >= a.length) i = 0;
    return a[i];
  }

  function fmt(key, n) {
    return t(key).replace(/N/g, String(n));
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  function log(msg) {
    if (typeof $ !== "undefined" && $.writeln) {
      $.writeln("[SmartPreComp] " + msg);
    }
  }

  function trim(s, max) {
    s = String(s).replace(/^\s+|\s+$/g, "");
    return s.length > max ? s.substring(0, max) : s;
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function cleanLayerName(n) {
    n = String(n).replace(/^\s+|\s+$/g, "");
    if (CFG.stripFileExtension) {
      n = n.replace(/\.[A-Za-z0-9]{2,5}$/, "");
    }
    /* Remove contadores de precomps anteriores: "+2", "+2 +1", etc. */
    n = n.replace(/(?:\s*\+\s*\d+)+$/, "");
    /* Remove prefixos repetidos no inicio: PRE_PRE_Titulo -> Titulo.
       Tambem aceita o prefixo configurado no painel (ex.: FX_FX_Titulo). */
    var prefixos = ["PRE_"];
    var atual = String(CFG.prefix || "").replace(/^\s+|\s+$/g, "");
    if (atual.length) prefixos.push(escapeRegExp(atual));
    n = n.replace(new RegExp("^(?:" + prefixos.join("|") + ")+", "i"), "");
    n = n.replace(/^\s+/, "").replace(/[\s_\-]+$/g, "");
    return n || "Pre Comp";
  }

  function buildName(layers) {
    // "topo" = menor índice (primeira layer no Timeline)
    var top = layers[0];
    for (var i = 1; i < layers.length; i++) {
      if (layers[i].index < top.index) top = layers[i];
    }

    var name = CFG.prefix + cleanLayerName(top.name);
    if (layers.length > 1) {
      var extra = " +" + (layers.length - 1);
      if (name.length + extra.length <= CFG.limitName) name += extra;
    }
    return trim(name, CFG.limitName);
  }

  function indicesOf(layers) {
    var out = [];
    for (var i = 0; i < layers.length; i++) out.push(layers[i].index);
    return out.sort(function (a, b) { return a - b; });
  }

  function isContiguous(indices) {
    for (var i = 1; i < indices.length; i++) {
      if (indices[i] !== indices[i - 1] + 1) return false;
    }
    return true;
  }

  // Leva as layers selecionadas para o topo mantendo a ordem relativa entre
  // elas. Percorre de baixo para cima (maior index primeiro) usando apenas
  // moveToBeginning(), disponivel desde o CS6. Layer.index é somente-leitura.
  function moveSelectedToTop(selected) {
    for (var i = selected.length - 1; i >= 0; i--) {
      selected[i].moveToBeginning();
    }
  }

  function findFolder(name) {
    for (var i = 1; i <= app.project.numItems; i++) {
      var item = app.project.item(i);
      if (item instanceof FolderItem && item.name === name) return item;
    }
    return null;
  }

  function findPrecompLayer(comp, newComp) {
    var l;
    for (var i = 1; i <= comp.numLayers; i++) {
      l = comp.layer(i);
      if (l instanceof AVLayer && l.source === newComp) return l;
    }
    return comp.selectedLayers.length ? comp.selectedLayers[0] : null;
  }

  // ---------------------------------------------------------------------------
  // Interface (ScriptUI) - mesma linguagem visual do SmartRender Queue:
  // fundo #181818, superficies #202020/#262626, borda #383838 e acento
  // laranja #ff5a1f. Badge de marca, "core box", linhas de modo estilo
  // fila selecionada, campos escuros e botao primario laranja.
  // ---------------------------------------------------------------------------
  function askMode(count) {
    if (!CFG.showModeDialog) return CFG.defaultMode;

    var fallback = function () {
      var sep = confirm((count === 1 ? t("selected1") : fmt("selectedN", count)) +
                        "\n\nOK = " + t("modeSep") + "\n" +
                        t("cancel") + " = " + t("modeMerge"));
      return sep ? "separate" : "merge";
    };

    if (typeof Window === "undefined") return fallback();

    var tentativa = 0;

    // Trocar idioma fecha com codigo 2 e reabre ja traduzido, mantendo as
    // opcoes escolhidas. Cancelar/OK fecham explicitamente com 0 / 1.
    while (tentativa < 12) {
      tentativa++;

      try {
        var C = {
          bg:         [24, 24, 24],    // #181818
          topo:       [36, 36, 36],    // #242424
          topoFim:    [29, 29, 29],    // #1d1d1d
          surface:    [32, 32, 32],    // #202020
          surface2:   [38, 38, 38],    // #262626
          surface3:   [46, 46, 46],    // #2e2e2e
          borda:      [56, 56, 56],    // #383838
          input:      [21, 21, 21],    // #151515
          selecionado:[51, 48, 46],    // #33302e (linha ativa da fila)
          acento:     [255, 90, 31],   // #ff5a1f
          acentoHi:   [255, 112, 56],  // #ff7038
          azul:       [76, 154, 255],  // #4c9aff
          verde:      [78, 201, 160],  // #4ec9a0
          texto:      [222, 222, 222], // #dedede
          muted:      [141, 141, 141], // #8d8d8d
          branco:     [255, 255, 255]
        };

        // Mesma familia do app (Segoe UI); Arial como fallback no Mac.
        var family = "Arial";
        try {
          if (ScriptUI.newFont("Segoe UI", "Regular", 11)) family = "Segoe UI";
        } catch (eFam) {}

        var F = {};
        try {
          F.mark  = ScriptUI.newFont(family, "Bold", 14);
          F.h1    = ScriptUI.newFont(family, "Bold", 13);
          F.h2    = ScriptUI.newFont(family, "Regular", 10);
          F.linha = ScriptUI.newFont(family, "Bold", 11);
          F.desc  = ScriptUI.newFont(family, "Regular", 10);
          F.small = ScriptUI.newFont(family, "Regular", 10);
          F.mini  = ScriptUI.newFont(family, "Regular", 9);
          F.btn   = ScriptUI.newFont(family, "Bold", 11);
        } catch (eF) {}

        function style(item, fg, bg, font) {
          try { if (fg) item.graphics.foregroundColor = fg; } catch (e1) {}
          try { if (bg) item.graphics.backgroundColor = bg; } catch (e2) {}
          try { if (font) item.graphics.font = font; } catch (e3) {}
        }

        // Pinta o botao so se a versao aceitar as cores; senao volta ao
        // visual nativo (evita texto branco sobre fundo claro).
        function paintButton(btn, fg, bg) {
          var oldFg = null, oldBg = null;
          try {
            oldFg = btn.graphics.foregroundColor;
            oldBg = btn.graphics.backgroundColor;
            btn.graphics.foregroundColor = fg;
            btn.graphics.backgroundColor = bg;
            var atual = btn.graphics.backgroundColor;
            var aplicou = atual && atual.length === 3 &&
                          atual[0] === bg[0] && atual[1] === bg[1] && atual[2] === bg[2];
            if (!aplicou) {
              btn.graphics.backgroundColor = oldBg;
              btn.graphics.foregroundColor = oldFg;
            }
          } catch (e) {
            try {
              if (oldBg) btn.graphics.backgroundColor = oldBg;
              if (oldFg) btn.graphics.foregroundColor = oldFg;
            } catch (e2) {}
          }
        }

        function traco(parent, cor, larg, alt) {
          var g = parent.add("group");
          g.alignment = ["fill", "top"];
          g.preferredSize = [larg, alt];
          style(g, null, cor);
          return g;
        }

        var dlg = new Window("dialog", "Smart Pre-Comp");
        dlg.orientation = "column";
        dlg.alignChildren = ["fill", "top"];
        try { dlg.margins = [0, 0, 0, 0]; } catch (eM) {}
        dlg.spacing = 0;
        style(dlg, C.texto, C.bg);

        // === Topbar (gradiente #242424 -> #1d1d1d simulado por faixas) =======
        var topo = dlg.add("group");
        topo.orientation = "row";
        topo.alignment = ["fill", "top"];
        topo.alignChildren = ["left", "center"];
        topo.margins = [0, 0, 0, 0];
        topo.spacing = 0;
        style(topo, C.texto, C.topo);

        var marca = topo.add("group");
        marca.preferredSize = [38, 38];
        marca.alignment = ["left", "center"];
        marca.alignChildren = ["center", "center"];
        marca.margins = [0, 0, 0, 0];
        style(marca, C.branco, C.acento);
        var marcaTxt = marca.add("statictext", undefined, "SP");
        marcaTxt.margins = [0, 0, 0, 0];
        style(marcaTxt, C.branco, null, F.mark);

        var textosTopo = topo.add("group");
        textosTopo.orientation = "column";
        textosTopo.alignment = ["fill", "center"];
        textosTopo.alignChildren = ["left", "center"];
        textosTopo.margins = [12, 8, 8, 8];
        textosTopo.spacing = 2;
        var h1 = textosTopo.add("statictext", undefined, "Smart Pre-Comp");
        style(h1, C.branco, null, F.h1);
        var h2 = textosTopo.add("statictext", undefined,
                                t("subtitle") + "  |  v2.3");
        style(h2, C.muted, null, F.h2);

        // "Core box" estilo SmartRender Queue: ponto de status + contexto.
        var core = topo.add("group");
        core.orientation = "row";
        core.alignment = ["right", "center"];
        core.alignChildren = ["left", "center"];
        core.margins = [8, 6, 12, 6];
        core.spacing = 5;
        style(core, C.texto, C.surface);
        var coreDot = core.add("statictext", undefined, "•");
        style(coreDot, C.verde, null, F.h1);
        var coreLbl = core.add("statictext", undefined, "AE");
        style(coreLbl, C.muted, null, F.mini);
        var coreVal = core.add("statictext", undefined,
                               count + " " + t("layerShort"));
        style(coreVal, C.texto, null, F.small);

        traco(dlg, C.borda, 1, 1);

        // === Toolbar: historico e seletor de idioma ==========================
        var histTxt = t("noHistory");
        if (STATE.history.length > 0) {
          var hp = STATE.history[0].split("|");
          var shortMode = (hp[1] === "separate") ? t("modeSep") : t("modeMerge");
          histTxt = hp[0] + "  -  " + shortMode + "  -  " + hp[2];
        }

        var toolbar = dlg.add("group");
        toolbar.orientation = "row";
        toolbar.alignment = ["fill", "top"];
        toolbar.alignChildren = ["left", "center"];
        toolbar.margins = [12, 8, 12, 3];
        style(toolbar, C.texto, C.surface);

        var stats = toolbar.add("group");
        stats.orientation = "column";
        stats.alignChildren = ["left", "center"];
        stats.spacing = 1;
        var stat1 = stats.add("statictext", undefined, t("lastUsed") + histTxt);
        style(stat1, C.muted, null, F.small);
        var stat2 = stats.add("statictext", undefined, "");
        style(stat2, C.acento, null, F.h2);

        var langGrp = toolbar.add("group");
        langGrp.orientation = "row";
        langGrp.alignment = ["right", "center"];
        langGrp.alignChildren = ["left", "center"];
        langGrp.spacing = 5;
        var lblLang = langGrp.add("statictext", undefined, t("langLabel"));
        style(lblLang, C.muted, null, F.mini);
        var ddIdioma = langGrp.add("dropdownlist", undefined, []);
        ddIdioma.add("item", "Portugues (BR)");
        ddIdioma.add("item", "English");
        ddIdioma.add("item", "Espanol");
        ddIdioma.selection = STATE.lang;
        ddIdioma.preferredSize = [108, 20];
        style(ddIdioma, C.texto, C.surface3, F.small);

        // === Modos: linhas estilo "fila selecionada" do SmartRender Queue ====
        var pModos = dlg.add("panel", undefined, t("modeTitle"));
        pModos.orientation = "column";
        pModos.alignment = ["fill", "top"];
        pModos.alignChildren = ["fill", "top"];
        pModos.margins = [12, 8, 12, 1];
        pModos.spacing = 5;
        style(pModos, C.muted, C.surface);

        function makeCard(parent, numero, titulo, descricao) {
          var row = parent.add("group");
          row.orientation = "row";
          row.alignment = ["fill", "top"];
          row.alignChildren = ["left", "fill"];
          row.spacing = 0;
          row.margins = [0, 0, 0, 0];

          var barra = row.add("group");
          barra.alignment = ["left", "fill"];
          barra.preferredSize = [3, 1];

          var badge = row.add("group");
          badge.alignment = ["left", "center"];
          badge.preferredSize = [26, 26];
          badge.alignChildren = ["center", "center"];
          badge.margins = [0, 0, 0, 0];
          var badgeTxt = badge.add("statictext", undefined, numero);
          badgeTxt.margins = [0, 0, 0, 0];

          var corpo = row.add("group");
          corpo.orientation = "column";
          corpo.alignment = ["fill", "center"];
          corpo.alignChildren = ["left", "center"];
          corpo.margins = [10, 6, 8, 6];
          corpo.spacing = 2;

          var radio = corpo.add("radiobutton", undefined, titulo);
          var desc = corpo.add("statictext", undefined, descricao);
          desc.margins = [20, 0, 0, 0];

          return { root: row, bar: barra, badge: badge, badgeTxt: badgeTxt,
                   radio: radio, desc: desc };
        }

        var cMerge = makeCard(pModos, "01", t("mergeTitle"),
                              count === 1 ? t("mergeOne") : fmt("mergeDesc", count));
        var cSep = makeCard(pModos, "02", t("sepTitle"),
                            count === 1 ? t("sepDesc1") : fmt("sepDesc", count));

        cMerge.radio.value = (STATE.mode === "merge");
        cSep.radio.value = !cMerge.radio.value;

        if (count === 1) {
          cMerge.radio.value = false;
          cSep.radio.value = true;
          cMerge.radio.enabled = false;
          cMerge.desc.text = t("mergeOne");
        }

        function refresh() {
          var m = cMerge.radio.value;
          style(cMerge.root, C.texto,  m ? C.selecionado : C.surface);
          style(cSep.root,   C.texto,  m ? C.surface    : C.selecionado);
          style(cMerge.bar,  null,     m ? C.acento     : C.borda);
          style(cSep.bar,    null,     m ? C.borda      : C.acento);
          style(cMerge.badge,null,     m ? C.acento     : C.surface3);
          style(cSep.badge,  null,     m ? C.surface3   : C.acento);
          style(cMerge.badgeTxt, m ? C.branco : C.muted, null, F.small);
          style(cSep.badgeTxt,   m ? C.muted  : C.branco, null, F.small);
          style(cMerge.radio, C.texto, null, m ? F.linha : F.desc);
          style(cSep.radio,   C.texto, null, m ? F.desc  : F.linha);
          style(cMerge.desc, C.muted, null, m ? F.desc  : F.small);
          style(cSep.desc,   C.muted, null, m ? F.small : F.desc);
          stat2.text = "• " + (m ? t("modeMerge") : t("modeSep"));
          style(stat2, m ? C.acento : C.azul, null, F.h2);
        }
        cMerge.radio.onClick = function () { cSep.radio.value = false; refresh(); };
        cSep.radio.onClick = function () { cMerge.radio.value = false; refresh(); };
        refresh();

        // === Opcoes: fieldset com campos escuros =============================
        var pOpcoes = dlg.add("panel", undefined, t("optTitle"));
        pOpcoes.orientation = "column";
        pOpcoes.alignment = ["fill", "top"];
        pOpcoes.alignChildren = ["left", "top"];
        pOpcoes.margins = [12, 8, 12, 1];
        pOpcoes.spacing = 6;
        style(pOpcoes, C.muted, C.surface);

        var cbDur = pOpcoes.add("checkbox", undefined, t("optDur"));
        var cbPasta = pOpcoes.add("checkbox", undefined,
                                  t("optFolder") + CFG.folderName);
        cbDur.value = !!STATE.adjust;
        cbPasta.value = !!STATE.folder;
        style(cbDur, C.texto, null, F.small);
        style(cbPasta, C.texto, null, F.small);

        var linhaPrefixo = pOpcoes.add("group");
        linhaPrefixo.orientation = "row";
        linhaPrefixo.alignment = ["left", "center"];
        linhaPrefixo.alignChildren = ["left", "center"];
        linhaPrefixo.spacing = 6;
        var lblPrefixo = linhaPrefixo.add("statictext", undefined, t("prefix"));
        style(lblPrefixo, C.muted, null, F.mini);
        var edPrefix = linhaPrefixo.add("edittext", undefined, STATE.prefix);
        edPrefix.characters = 24;
        edPrefix.preferredSize = [170, 20];
        style(edPrefix, C.texto, C.input, F.small);
        var lblPrefixoHint = linhaPrefixo.add("statictext", undefined, t("prefixHint"));
        style(lblPrefixoHint, C.muted, null, F.mini);

        // === Rodape / statusbar ==============================================
        traco(dlg, C.borda, 1, 1);

        var rodape = dlg.add("group");
        rodape.orientation = "row";
        rodape.alignment = ["fill", "bottom"];
        rodape.alignChildren = ["left", "center"];
        rodape.margins = [12, 6, 12, 10];
        rodape.spacing = 8;
        style(rodape, C.texto, C.surface2);

        var dica = rodape.add("statictext", undefined, t("hint"));
        style(dica, C.muted, null, F.mini);

        var botoes = rodape.add("group");
        botoes.orientation = "row";
        botoes.alignment = ["right", "center"];
        botoes.alignChildren = ["left", "center"];
        botoes.spacing = 6;
        var btnCancel = botoes.add("button", undefined, t("cancel"), { name: "cancel" });
        var btnOk = botoes.add("button", undefined, t("ok"), { name: "ok" });
        btnCancel.preferredSize = [84, 24];
        btnOk.preferredSize = [64, 24];
        style(btnCancel, C.texto, C.surface3, F.btn);
        style(btnOk, C.branco, C.acento, F.btn);
        paintButton(btnCancel, C.texto, C.surface3);
        paintButton(btnOk, C.branco, C.acento);

        // Fechamento EXPLICITO: em algumas versoes do ScriptUI, os nomes
        // "cancel"/"ok" e as propriedades cancelElement/defaultElement nao
        // fecham sozinhos. Chamar dlg.close() no onClick resolve em todas.
        btnCancel.onClick = function () { try { dlg.close(0); } catch (eX) {} };
        btnOk.onClick     = function () { try { dlg.close(1); } catch (eY) {} };
        try { dlg.defaultElement = btnOk; } catch (eD) {}
        try { dlg.cancelElement = btnCancel; } catch (eC) {}

        var langChanged = false;
        ddIdioma.onChange = function () {
          if (ddIdioma.selection && ddIdioma.selection.index !== STATE.lang) {
            STATE.lang = ddIdioma.selection.index;
            langChanged = true;
            saveState();
            try { dlg.close(2); } catch (eX) {}
          }
        };

        var res = dlg.show();
        if (langChanged && res === 2) continue;   // reabre no novo idioma
        if (res !== 1) return null;               // cancelado (0, -1 ou outro)

        STATE.lang = ddIdioma.selection ? ddIdioma.selection.index : STATE.lang;
        STATE.mode = cSep.radio.value ? "separate" : "merge";
        STATE.adjust = cbDur.value;
        STATE.folder = cbPasta.value;
        // Prefixo livre: ate 24 caracteres e pode ficar vazio (sem prefixo).
        STATE.prefix = trim(edPrefix.text, 24);

        applyState();
        saveState();
        return STATE.mode;

      } catch (e) {
        log("ScriptUI indisponivel, usando confirm(): " + e.toString());
        return fallback();
      }
    }
    return CFG.defaultMode;
  }

  // Núcleo: precomposta um grupo de layers (1 ou mais) e aplica o corte
  // "time span" da captura. 'layers' deve vir ordenado por index (topo->baixo).
  function precomposeGroup(comp, layers) {
    var minIn = layers[0].inPoint;
    var maxOut = layers[0].outPoint;
    for (var i = 1; i < layers.length; i++) {
      if (layers[i].inPoint < minIn) minIn = layers[i].inPoint;
      if (layers[i].outPoint > maxOut) maxOut = layers[i].outPoint;
    }

    var moveAll = layers.length > 1
      ? true
      : (CFG.singleLayerLeaveAttributes ? false : CFG.moveAllAttributes);

    var name = buildName(layers);
    var newComp = comp.layers.precompose(indicesOf(layers), name, moveAll);
    var precompLayer = findPrecompLayer(comp, newComp);
    var ajustarTempo = CFG.adjustDurationToSelection && moveAll && (maxOut - minIn) > 0;

    // Sem o ajuste de duracao, o conteudo dentro do precomp mantem os
    // startTime originais. Por isso a layer do precomp precisa comecar em 0
    // no comp pai e ser aparada no intervalo das layers originais: assim o
    // inicio continua igual ao de antes de usar o plugin.
    if (precompLayer && !ajustarTempo) {
      precompLayer.startTime = 0;
      precompLayer.inPoint = minIn;
      precompLayer.outPoint = maxOut;
      log("Sem corte de duracao: inicio/out preservados em " +
          minIn.toFixed(3) + "s - " + maxOut.toFixed(3) + "s.");
    }


    // Reproduz o checkbox da captura: duração = intervalo das layers
    if (ajustarTempo) {
      var shifted = 0;
      for (var n = 1; n <= newComp.numLayers; n++) {
        newComp.layer(n).startTime -= minIn;
        shifted++;
      }

      var span = maxOut - minIn;
      var durAjustada = false;

      // Caminho normal: AVItem.duration é read/write para CompItem desde o CS6
      try {
        newComp.duration = span;
        durAjustada = true;
      } catch (e) {
        log("AVItem.duration indisponível: " + e.toString());
      }

      // Fallback cross-version: area de trabalho + comando 2360
      if (!durAjustada) {
        try {
          newComp.workAreaStart = 0;
          newComp.workAreaDuration = span;
          newComp.openInViewer().setActive();
          app.executeCommand(2360);
          comp.openInViewer().setActive();
          durAjustada = true;
          log("Duração ajustada via comando 2360 (fallback).");
        } catch (e2) {
          log("Fallback via comando 2360 falhou: " + e2.toString());
        }
      }

      if (precompLayer) {
        precompLayer.startTime = minIn;
        precompLayer.inPoint = minIn;
        precompLayer.outPoint = maxOut;
      }
      log("Corte de \"" + newComp.name + "\": " + shifted + " layer(s), " +
          span.toFixed(3) + "s.");
    }

    if (CFG.organizeInFolder) {
      var folder = findFolder(CFG.folderName);
      if (!folder) folder = app.project.items.addFolder(CFG.folderName);
      newComp.parentFolder = folder;
    }
    if (CFG.labelColor > 0) newComp.label = CFG.labelColor;

    return { comp: newComp, layer: precompLayer, name: newComp.name };
  }

  // ---------------------------------------------------------------------------
  // Corpo principal
  // ---------------------------------------------------------------------------
  app.beginUndoGroup("Smart Pre-Comp");

  try {
    var comp = app.project.activeItem;

    if (!comp || !(comp instanceof CompItem)) {
      alert(t("noComp"));
    } else {
      var selected = comp.selectedLayers.slice(0);

      if (selected.length === 0) {
        alert(t("noLayers"));
      } else {
        // Ordena por índice (topo -> baixo) sem depender da ordem de clique
        selected.sort(function (a, b) { return a.index - b.index; });

        var mode = askMode(selected.length);

        if (mode) {
          var criados = [];

          if (mode === "separate") {
            // >>> UM PRECOMP POR LAYER <<<
            // De baixo para cima: precompor uma layer não altera o índice
            // das layers que estão acima dela.
            for (var x = selected.length - 1; x >= 0; x--) {
              var r = precomposeGroup(comp, [selected[x]]);
              if (r) criados.push(r);
            }
            log("Modo separado: " + criados.length + " precomps criados.");

          } else {
            // >>> JUNTAR TODAS EM UMA COMP <<<
            var indices = indicesOf(selected);
            var contiguo = isContiguous(indices);
            var precisouMover = false;
            var layerAboveSelection = null;

            if (selected[0].index > 1) {
              layerAboveSelection = comp.layer(selected[0].index - 1);
            }

            if (!contiguo && CFG.mergeNonContiguous) {
              moveSelectedToTop(selected);
              indices = [];
              for (var k = 0; k < selected.length; k++) indices.push(k + 1);
              precisouMover = true;
              log("Seleção não contígua; layers agrupadas no topo temporariamente.");
            }

            if (contiguo || precisouMover) {
              var grupo = precomposeGroup(comp, selected);

              if (precisouMover && layerAboveSelection && grupo.layer) {
                grupo.layer.moveAfter(layerAboveSelection);
              }
              if (grupo) criados.push(grupo);
            } else {
              alert(t("nonContig"));
            }
          }

          // Deixa os precomps criados selecionados, prontos para renomear
          for (var d = 1; d <= comp.numLayers; d++) comp.layer(d).selected = false;
          for (var c = 0; c < criados.length; c++) {
            if (criados[c].layer) criados[c].layer.selected = true;
          }

          if (CFG.openInViewer && criados.length > 0) {
            criados[criados.length - 1].comp.openInViewer().setActive();
          }

          log("Pronto: " + criados.length + " precomp(s) - modo " + mode + ".");

          // Grava esta execucao no historico de "ultimo uso".
          addHistory(mode, selected.length);
          saveState();

          if (CFG.showSuccessAlert) {
            alert(t("doneTitle") + "\n" + criados.length + t("doneBody"));
          }
        } else {
          log("Operação cancelada pelo usuário.");
        }
      }
    }
  } catch (err) {
    alert(t("errTitle") + err.toString() +
          (err.line ? t("errLine") + err.line + ")" : "") + t("errTip"));
    log("ERRO: " + err.toString());
  } finally {
    app.endUndoGroup();
  }
})();
