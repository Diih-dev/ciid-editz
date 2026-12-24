/*
 * FlasH LayeR
 * Versao 2.19
 *
 * Script para After Effects CC 2014 (13.0) ate versoes atuais.
 * Usa apenas APIs ExtendScript antigas, sem recursos modernos de JavaScript.
 *
 * Funcoes:
 *  - Criar camada Null controladora, com opcao de parentear as selecionadas
 *  - Criar um Null para cada camada selecionada
 *  - Criar 2 ou 3 Nulls de uma vez (+2, +3)
 *  - Criar solido e ajuste
 *  - Selecionar todas as camadas da composicao ativa
 *
 * Instalacao:
 *  - Windows: ...\Adobe After Effects <versao>\Support Files\Scripts\
 *  - macOS:   /Applications/Adobe After Effects <versao>/Scripts/
 *  - Para painel dockavel, coloque em "Scripts/ScriptUI Panels/"
 *
 * Uso: File > Scripts > FlasH_LayeR.jsx
 */

(function (thisObj) {

    var SCRIPT_TITLE = "FlasH LayeR";
    var VERSION = "2.19";

    // ---------------------------------------------------------------
    // Idiomas / Languages / Idiomas
    // Textos em ASCII para evitar problemas de codificacao no ExtendScript.
    // ---------------------------------------------------------------

    var STRINGS = {
        pt: {
            subtitle: "Camadas | After Effects 2014+",
            activeComp: "COMP ATIVA",
            noComp: "(nenhuma)",
            createLayers: "CRIAR CAMADAS",
            nullBtn: "+ Null",
            solidBtn: "+ Solido",
            adjustBtn: "+ Ajuste",
            parentChk: "Parentear ao novo Null",
            selectAll: "Selecionar todas as camadas",
            langLabel: "Idioma",
            tipNull: "Cria Nulls na posicao da selecao, logo acima das camadas. Uma selecionada: 1 Null. Varias: 1 por camada. Nenhuma: centro da comp.",
            tipNull2: "Cria 2 Nulls em cadeia (null 2 filho do null 1) e parenteia a selecao ao ultimo Null.",
            tipNull3: "Cria 3 Nulls em cadeia (3 -> 2 -> 1) e parenteia a selecao ao ultimo Null.",
            tipSolid: "Cria um solido do tamanho da comp, logo acima da selecao.",
            tipAdjust: "Cria uma camada de ajuste do tamanho da comp, logo acima da selecao.",
            tipParent: "Se marcado, as camadas sao parenteadas aos Nulls criados.",
            tipSelectAll: "Seleciona todas as camadas da comp ativa.",
            tipLang: "Idioma da interface.",
            layerSolid: "Solido",
            layerAdjust: "Ajuste",
            errProject: "Abra um projeto primeiro.",
            errPrefix: "Erro: ",
            errComp: "Abra ou selecione uma composicao no projeto.",
            errNoSelection: "Selecione pelo menos uma camada na composicao ativa.",
            errParent: "Nao foi possivel parentear as camadas selecionadas.\n" +
                "Verifique se estao bloqueadas (cadeado) na Timeline.",
            errParentPartial: "Algumas camadas nao foram vinculadas.\n" +
                "Verifique o cadeado dessas camadas na Timeline."
        },
        en: {
            subtitle: "Layers | After Effects 2014+",
            activeComp: "ACTIVE COMP",
            noComp: "(none)",
            createLayers: "CREATE LAYERS",
            nullBtn: "+ Null",
            solidBtn: "+ Solid",
            adjustBtn: "+ Adjustment",
            parentChk: "Parent to new Null",
            selectAll: "Select all layers",
            langLabel: "Language",
            tipNull: "Creates Nulls at the selection position, just above the layers. One selected: 1 Null. Several: 1 per layer. None: comp center.",
            tipNull2: "Creates 2 chained Nulls (null 2 child of null 1) and parents the selection to the last Null.",
            tipNull3: "Creates 3 chained Nulls (3 -> 2 -> 1) and parents the selection to the last Null.",
            tipSolid: "Creates a solid matching the comp size, just above the selection.",
            tipAdjust: "Creates an adjustment layer matching the comp size, just above the selection.",
            tipParent: "When checked, layers are parented to the created Nulls.",
            tipSelectAll: "Selects all layers in the active comp.",
            tipLang: "Interface language.",
            layerSolid: "Solid",
            layerAdjust: "Adjustment",
            errProject: "Open a project first.",
            errPrefix: "Error: ",
            errComp: "Open or select a composition in the project.",
            errNoSelection: "Select at least one layer in the active composition.",
            errParent: "Could not parent the selected layers.\n" +
                "Check if they are locked in the Timeline.",
            errParentPartial: "Some layers were not linked.\n" +
                "Check the lock icon of those layers in the Timeline."
        },
        es: {
            subtitle: "Capas | After Effects 2014+",
            activeComp: "COMP ACTIVA",
            noComp: "(ninguna)",
            createLayers: "CREAR CAPAS",
            nullBtn: "+ Null",
            solidBtn: "+ Solido",
            adjustBtn: "+ Ajuste",
            parentChk: "Vincular al nuevo Null",
            selectAll: "Seleccionar todas las capas",
            langLabel: "Idioma",
            tipNull: "Crea Nulls en la posicion de la seleccion, justo encima de las capas. Una seleccionada: 1 Null. Varias: 1 por capa. Ninguna: centro de la comp.",
            tipNull2: "Crea 2 Nulls en cadena (null 2 hijo del null 1) y vincula la seleccion al ultimo Null.",
            tipNull3: "Crea 3 Nulls en cadena (3 -> 2 -> 1) y vincula la seleccion al ultimo Null.",
            tipSolid: "Crea un solido con las dimensiones de la comp, justo encima de la seleccion.",
            tipAdjust: "Crea una capa de ajuste con las dimensiones de la comp, justo encima de la seleccion.",
            tipParent: "Si esta marcado, las capas se vinculan a los Nulls creados.",
            tipSelectAll: "Selecciona todas las capas de la comp activa.",
            tipLang: "Idioma de la interfaz.",
            layerSolid: "Solido",
            layerAdjust: "Ajuste",
            errProject: "Abra un proyecto primero.",
            errPrefix: "Error: ",
            errComp: "Abra o seleccione una composicion en el proyecto.",
            errNoSelection: "Seleccione al menos una capa en la composicion activa.",
            errParent: "No se pudieron vincular las capas seleccionadas.\n" +
                "Compruebe si estan bloqueadas en la Timeline.",
            errParentPartial: "Algunas capas no se vincularon.\n" +
                "Compruebe el candado de esas capas en la Timeline."
        }
    };

    var LANG_KEY = "flashLayerLang";
    var lang = "pt";

    try {
        if ($.global[LANG_KEY] && STRINGS[$.global[LANG_KEY]]) {
            lang = $.global[LANG_KEY];
        }
    } catch (e) {
        // sessao sem global; mantem o portugues
    }

    function t(key) {
        var table = STRINGS[lang];
        if (table && table[key] !== undefined) {
            return table[key];
        }
        if (STRINGS.pt[key] !== undefined) {
            return STRINGS.pt[key];
        }
        return key;
    }

    var PREF_PARENT = true;

    function getSettingsFile() {
        try {
            var base = Folder.userData;
            var basePath = (base && base.fsName) ? base.fsName : String(base);
            if (!basePath) {
                return null;
            }
            var folder = new Folder(basePath + "/FlasH_LayeR");
            if (!folder.exists) {
                folder.create();
            }
            return new File(folder.fsName + "/settings.txt");
        } catch (e) {
            return null;
        }
    }

    function loadSettings() {
        var f = getSettingsFile();
        if (!f || !f.exists) {
            return;
        }
        try {
            f.open("r");
            var text = f.read();
            f.close();
            var lines = text.split(/\r?\n/);
            for (var i = 0; i < lines.length; i++) {
                var pos = lines[i].indexOf("=");
                if (pos < 0) {
                    continue;
                }
                var key = lines[i].substring(0, pos);
                var val = lines[i].substring(pos + 1);
                if (key === "lang" && STRINGS[val]) {
                    lang = val;
                } else if (key === "parent") {
                    PREF_PARENT = (val === "1");
                }
            }
        } catch (e) {
            // leitura bloqueada; mantem os padroes
        }
    }

    function saveSettings() {
        var f = getSettingsFile();
        if (!f) {
            return;
        }
        var checked = false;
        try {
            if (typeof parentChk !== "undefined" && parentChk && parentChk.value) {
                checked = true;
            }
        } catch (e) {}
        try {
            f.open("w");
            f.write("lang=" + lang + "\n");
            f.write("parent=" + (checked ? "1" : "0") + "\n");
            f.close();
        } catch (e) {
            // gravacao bloqueada; $.global mantem a sessao atual
        }
    }

    function saveLang(code) {
        lang = code;
        try {
            $.global[LANG_KEY] = code;
        } catch (e) {
            // sessao sem global
        }
        saveSettings();
    }

    loadSettings();

    // ---------------------------------------------------------------
    // Utilitarios
    // ---------------------------------------------------------------

    function getActiveComp() {
        if (!app.project) {
            return null;
        }
        var item = app.project.activeItem;
        if (item && item instanceof CompItem) {
            return item;
        }
        return null;
    }

    function getSelectedLayers(comp) {
        var arr = [];
        for (var i = 1; i <= comp.numLayers; i++) {
            var lyr = comp.layer(i);
            if (lyr.selected) {
                arr.push(lyr);
            }
        }
        return arr;
    }

    // Retorna o intervalo de tempo a usar na criacao de novas camadas.
    // Sem selecao: comp inteira. Com selecao: do inPoint ao outPoint das camadas.
    function getRange(comp, layers) {
        if (!layers || layers.length === 0) {
            return { start: 0, duration: comp.duration };
        }

        var start = layers[0].inPoint;
        var end = layers[0].outPoint;

        for (var i = 1; i < layers.length; i++) {
            if (layers[i].inPoint < start) {
                start = layers[i].inPoint;
            }
            if (layers[i].outPoint > end) {
                end = layers[i].outPoint;
            }
        }

        var duration = end - start;
        if (duration <= 0) {
            duration = comp.frameDuration;
        }

        return { start: start, duration: duration };
    }

    function run(label, fn) {
        if (!app.project) {
            alert(t("errProject"));
            return false;
        }
        app.beginUndoGroup(label);
        var ok = false;
        try {
            fn();
            ok = true;
        } catch (err) {
            alert(t("errPrefix") + err.toString());
        } finally {
            app.endUndoGroup();
        }
        return ok;
    }

    function withComp(fn) {
        var comp = getActiveComp();
        if (!comp) {
            alert(t("errComp"));
            return;
        }
        refreshCompLabel();
        run("FlasH LayeR", function () {
            fn(comp);
        });
    }

    // ---------------------------------------------------------------
    // Acoes
    // ---------------------------------------------------------------

    // Cameras e luzes sao sempre 3D e nao tem a propriedade threeDLayer.
    function isLayer3D(lyr) {
        try {
            if (lyr instanceof CameraLayer) {
                return true;
            }
        } catch (e) {}
        try {
            if (lyr instanceof LightLayer) {
                return true;
            }
        } catch (e) {}
        try {
            if (lyr.threeDLayer) {
                return true;
            }
        } catch (e) {}
        try {
            // Fallback: cameras/luzes tem Position com 3 valores e sem Anchor Point.
            if (!lyr.property("Anchor Point") && lyr.property("Position").value.length > 2) {
                return true;
            }
        } catch (e) {}
        return false;
    }

    // Ponto da camada no espaco da composicao, usado para posicionar o Null.
    function getLayerCompPoint(lyr) {
        var p = null;

        try {
            var ap = lyr.property("Anchor Point").value;
            var pt = (isLayer3D(lyr) && ap.length > 2)
                ? [ap[0], ap[1], ap[2]]
                : [ap[0], ap[1]];
            p = lyr.toComp(pt);
        } catch (e) {
            p = null;
        }

        // Fallback para camadas em que toComp nao esta disponivel.
        if (!p || p.length < 2 || isNaN(p[0]) || isNaN(p[1])) {
            try {
                p = lyr.property("Position").value;
            } catch (e2) {
                p = null;
            }
        }

        if (!p || p.length < 2 || isNaN(p[0]) || isNaN(p[1])) {
            return null;
        }

        return {
            x: p[0],
            y: p[1],
            z: (p.length > 2 && !isNaN(p[2])) ? p[2] : 0
        };
    }

    // Centro das camadas selecionadas no espaco da composicao.
    function getSelectionCenter(comp, layers) {
        var x = 0;
        var y = 0;
        var z = 0;
        var n = 0;
        var is3D = false;

        for (var i = 0; i < layers.length; i++) {
            if (isLayer3D(layers[i])) {
                is3D = true;
            }
            var p = getLayerCompPoint(layers[i]);
            if (p) {
                x += p.x;
                y += p.y;
                z += p.z;
                n++;
            }
        }

        if (n === 0) {
            return { x: comp.width / 2, y: comp.height / 2, z: 0, is3D: is3D };
        }

        return { x: x / n, y: y / n, z: z / n, is3D: is3D };
    }

    // Coloca a camada nova logo acima da selecao, nao no topo da pilha.
    function placeNewLayer(layer, selected) {
        try {
            if (selected && selected.length > 0) {
                layer.moveBefore(selected[0]);
                return;
            }
        } catch (e) {
            // selecao invalida; cai para o topo
        }
        try {
            layer.moveToBeginning();
        } catch (e2) {}
    }

    // Aplica estilo, tempo e posicao em um Null recem-criado.
    function configureNull(ctrl, center, start, end) {
        ctrl.label = 9;
        ctrl.inPoint = start;
        ctrl.outPoint = end;

        // Posiciona o Null ANTES de parentear. Se a ordem for invertida,
        // as camadas filhas acompanham o salto do pai e mudam de lugar.
        if (center.is3D) {
            ctrl.threeDLayer = true;
            ctrl.property("Anchor Point").setValue([0, 0, 0]);
            ctrl.property("Position").setValue([center.x, center.y, center.z]);
        } else {
            ctrl.property("Anchor Point").setValue([0, 0]);
            ctrl.property("Position").setValue([center.x, center.y]);
        }
    }

    // Null da cadeia (+2 / +3): Anchor Point sempre no centro do null
    // (100x100 => [50,50]) e Position no ponto da selecao/comp.
    // Aplicado ANTES de parentear, como no botao de um Null so.
    function configureChainNull(ctrl, start, end, is3D, pos) {
        ctrl.label = 9;
        ctrl.inPoint = start;
        ctrl.outPoint = end;
        if (is3D) {
            ctrl.threeDLayer = true;
            ctrl.property("Anchor Point").setValue([50, 50, 0]);
            ctrl.property("Position").setValue([pos[0], pos[1], pos[2]]);
        } else {
            ctrl.property("Anchor Point").setValue([50, 50]);
            ctrl.property("Position").setValue([pos[0], pos[1]]);
        }
    }

    function addNullLayer(comp, doParent) {
        var selected = getSelectedLayers(comp);
        var range = getRange(comp, selected);
        var end = range.start + range.duration;
        var center = getSelectionCenter(comp, selected);

        var ctrl = comp.layers.addNull(end);
        ctrl.name = "CTRL_" + comp.name;
        placeNewLayer(ctrl, selected);
        configureNull(ctrl, center, range.start, end);

        if (doParent && selected.length > 0) {
            var linked = 0;
            var failed = 0;

            for (var i = 0; i < selected.length; i++) {
                if (selected[i] === ctrl) {
                    continue;
                }
                try {
                    selected[i].parent = ctrl;
                    if (selected[i].parent === ctrl) {
                        linked++;
                    } else {
                        failed++;
                    }
                } catch (e) {
                    failed++;
                }
            }

            if (linked === 0 && failed > 0) {
                alert(t("errParent"));
            } else if (failed > 0) {
                alert(t("errParentPartial"));
            }
        }
    }

    // Cria uma quantidade fixa de Nulls (2 ou 3) de uma vez e os parenteia
    // em cadeia: null 1 = None, null 2 -> null 1, null 3 -> null 2.
    // As camadas selecionadas viram filhas do ULTIMO Null da cadeia.
    // Primeiro cria e configura todos os Nulls (anchor centralizado + position
    // no centro da selecao/comp); so depois faz os parents, sem alterar mais
    // o Transform de nenhum Null nem das camadas.
    function addMultipleNulls(comp, count, doParent) {
        var selected = getSelectedLayers(comp);
        var range = getRange(comp, selected);
        var end = range.start + range.duration;
        var center = getSelectionCenter(comp, selected);
        var pos = center.is3D
            ? [center.x, center.y, center.z]
            : [center.x, center.y];
        var created = [];
        var n, i;

        // Etapa 1: cria todos os Nulls e ajusta Anchor/Position de cada um.
        for (n = 0; n < count; n++) {
            var ctrl = comp.layers.addNull(end);
            ctrl.name = (n === 0) ? ("CTRL_" + comp.name) : ("CTRL_" + comp.name + " " + (n + 1));
            placeNewLayer(ctrl, selected);
            configureChainNull(ctrl, range.start, end, center.is3D, pos);
            created.push(ctrl);
        }

        var linked = 0;
        var failed = 0;

        // Etapa 2: apenas parents, sem tocar mais no Transform de ninguem.
        if (doParent) {
            // Cadeia entre os Nulls: cada um e filho do anterior.
            for (n = 1; n < created.length; n++) {
                try {
                    created[n].parent = created[n - 1];
                    if (created[n].parent === created[n - 1]) {
                        linked++;
                    } else {
                        failed++;
                    }
                } catch (eChain) {
                    failed++;
                }
            }

            // Camadas selecionadas sao filhas do ultimo Null da cadeia.
            if (selected.length > 0) {
                var last = created[created.length - 1];
                for (i = 0; i < selected.length; i++) {
                    try {
                        selected[i].parent = last;
                        if (selected[i].parent === last) {
                            linked++;
                        } else {
                            failed++;
                        }
                    } catch (e) {
                        failed++;
                    }
                }
            }
        }

        if (failed > 0) {
            if (linked === 0) {
                alert(t("errParent"));
            } else {
                alert(t("errParentPartial"));
            }
        }
    }

    // Cria um Null independente para cada camada selecionada.
    function addNullPerLayer(comp, doParent) {
        var selected = getSelectedLayers(comp);
        if (selected.length === 0) {
            alert(t("errNoSelection"));
            return;
        }

        var linked = 0;
        var failed = 0;

        for (var i = 0; i < selected.length; i++) {
            var lyr = selected[i];
            var start = lyr.inPoint;
            var end = lyr.outPoint;

            if (!(end > start)) {
                start = 0;
                end = comp.duration;
            }

            var center = getSelectionCenter(comp, [lyr]);
            var ctrl = comp.layers.addNull(end - start);
            ctrl.name = "CTRL_" + lyr.name;
            configureNull(ctrl, center, start, end);
            placeNewLayer(ctrl, [lyr]);

            if (doParent) {
                try {
                    lyr.parent = ctrl;
                    if (lyr.parent === ctrl) {
                        linked++;
                    } else {
                        failed++;
                    }
                } catch (e) {
                    failed++;
                }
            }
        }

        if (doParent) {
            if (linked === 0 && failed > 0) {
                alert(t("errParent"));
            } else if (failed > 0) {
                alert(t("errParentPartial"));
            }
        }
    }

    function addSolidLayer(comp) {
        var selected = getSelectedLayers(comp);
        var range = getRange(comp, selected);
        var end = range.start + range.duration;

        var lyr = comp.layers.addSolid(
            [0, 0, 0],
            t("layerSolid"),
            comp.width,
            comp.height,
            comp.pixelAspect,
            end
        );
        placeNewLayer(lyr, selected);
        lyr.inPoint = range.start;
        lyr.outPoint = end;
    }

    function addAdjustmentLayer(comp) {
        var selected = getSelectedLayers(comp);
        var range = getRange(comp, selected);
        var end = range.start + range.duration;

        var lyr = comp.layers.addSolid(
            [1, 1, 1],
            t("layerAdjust"),
            comp.width,
            comp.height,
            comp.pixelAspect,
            end
        );
        placeNewLayer(lyr, selected);
        lyr.adjustmentLayer = true;
        lyr.inPoint = range.start;
        lyr.outPoint = end;
    }

    // ---------------------------------------------------------------
    // Interface
    // ---------------------------------------------------------------

    var win = (thisObj instanceof Panel)
        ? thisObj
        : new Window("palette", SCRIPT_TITLE, undefined, { resizeable: true });

    win.orientation = "column";
    win.alignChildren = ["fill", "top"];
    win.spacing = 10;
    win.margins = 14;

    // ---------------------------------------------------------------
    // Visual
    // ---------------------------------------------------------------

    // Le a luminosidade da interface do After Effects para o painel usar a
    // mesma paleta clara/escura do aplicativo. Se a preferencia nao existir,
    // as cores nativas do host sao mantidas.
    var BRIGHTNESS_KEYS = [
        "User Interface Brightness (4) [0.0..1.0]",
        "User Interface Brightness (3) [0.0..1.0]",
        "User Interface Brightness (2) [0.0..1.0]",
        "User Interface Brightness [0.0..1.0]",
        "User Interface Brightness"
    ];

    function getUIBrightness() {
        var i, v, has;
        for (i = 0; i < BRIGHTNESS_KEYS.length; i++) {
            try {
                if (typeof PREFType !== "undefined") {
                    has = app.preferences.havePref(
                        "Main Pref Section v2",
                        BRIGHTNESS_KEYS[i],
                        PREFType.PREF_Type_MACHINE_INDEPENDENT
                    );
                    if (!has) {
                        continue;
                    }
                    v = app.preferences.getPrefAsFloat(
                        "Main Pref Section v2",
                        BRIGHTNESS_KEYS[i],
                        PREFType.PREF_Type_MACHINE_INDEPENDENT
                    );
                } else {
                    has = app.preferences.havePref("Main Pref Section v2", BRIGHTNESS_KEYS[i]);
                    if (!has) {
                        continue;
                    }
                    v = app.preferences.getPrefAsFloat("Main Pref Section v2", BRIGHTNESS_KEYS[i]);
                }
            } catch (e) {
                v = -1;
            }
            if (typeof v === "number" && !isNaN(v) && v >= 0 && v <= 1) {
                return v;
            }
        }
        return -1;
    }

    // Cor de texto usada pelo After Effects no tema atual (formato 0xAARRGGBB).
    function getUITextColor() {
        try {
            var s = app.preferences.getPrefAsString(
                "Main Pref Section v2",
                "User Interface Inverted Text Color"
            );
            if (s) {
                s = String(s).replace(/^0x/i, "");
                var n = parseInt(s, 16);
                if (!isNaN(n)) {
                    n = n & 0xFFFFFF;
                    return [
                        ((n >> 16) & 255) / 255,
                        ((n >> 8) & 255) / 255,
                        (n & 255) / 255
                    ];
                }
            }
        } catch (e) {
            // usa o fallback baseado na luminosidade
        }
        return null;
    }

    function clamp01(v) {
        if (v < 0) {
            return 0;
        }
        if (v > 1) {
            return 1;
        }
        return v;
    }

    function mixColor(a, b, amountOfA) {
        return [
            clamp01(a[0] * amountOfA + b[0] * (1 - amountOfA)),
            clamp01(a[1] * amountOfA + b[1] * (1 - amountOfA)),
            clamp01(a[2] * amountOfA + b[2] * (1 - amountOfA))
        ];
    }

    var UI_BRIGHTNESS = -1;
    var THEME_KNOWN = false;
    var THEME_LIGHT = false;
    var THEME_GRAY = 0.22;
    var THEME_TEXT = [0.93, 0.93, 0.93];

    var C_ACCENT = null;
    var C_ACCENT_DIM = null;
    var C_TEXT = null;
    var C_RED = [0.92, 0.22, 0.24];
    var C_WHITE = null;
    var C_MUTED = null;
    var C_HEADER_BG = null;
    var C_CARD_BG = null;

    // Calcula a paleta a partir do tema atual do After Effects. E chamada ao
    // criar o painel e novamente quando o painel recebe foco, para acompanhar
    // mudancas de luminosidade feitas em Preferencias > Aparencia.
    function computeTheme() {
        UI_BRIGHTNESS = getUIBrightness();
        THEME_KNOWN = (UI_BRIGHTNESS >= 0);

        // Cinza base do painel do AE: 0 = tema mais escuro, 1 = mais claro.
        THEME_GRAY = clamp01(0.13 + (THEME_KNOWN ? UI_BRIGHTNESS : 0.12) * 0.78);

        var text = getUITextColor();

        // O tema e claro quando a cor de texto do AE e escura.
        if (text) {
            THEME_TEXT = text;
            THEME_LIGHT = ((text[0] * 0.299 + text[1] * 0.587 + text[2] * 0.114) < 0.5);
        } else if (THEME_KNOWN) {
            THEME_LIGHT = (UI_BRIGHTNESS > 0.55);
            THEME_TEXT = THEME_LIGHT ? [0.10, 0.10, 0.10] : [0.93, 0.93, 0.93];
        } else {
            THEME_LIGHT = false;
            THEME_TEXT = [0.93, 0.93, 0.93];
        }

        // Sem a preferencia de luminosidade, deixa as cores nativas do host.
        C_ACCENT = THEME_KNOWN
            ? (THEME_LIGHT ? [0.06, 0.40, 0.78] : [0.36, 0.66, 1.00])
            : null;
        C_ACCENT_DIM = THEME_KNOWN
            ? (THEME_LIGHT ? [0.16, 0.43, 0.70] : [0.48, 0.64, 0.88])
            : null;
        C_TEXT = THEME_KNOWN ? THEME_TEXT : null;
        C_WHITE = C_TEXT;
        C_RED = THEME_LIGHT ? [0.78, 0.10, 0.12] : [0.92, 0.22, 0.24];
        C_MUTED = THEME_KNOWN
            ? mixColor(THEME_TEXT, [THEME_GRAY, THEME_GRAY, THEME_GRAY], 0.62)
            : null;
        C_HEADER_BG = THEME_KNOWN
            ? [clamp01(THEME_GRAY - 0.045), clamp01(THEME_GRAY - 0.045), clamp01(THEME_GRAY - 0.045)]
            : null;
        C_CARD_BG = THEME_KNOWN
            ? [clamp01(THEME_GRAY + 0.025), clamp01(THEME_GRAY + 0.025), clamp01(THEME_GRAY + 0.025)]
            : null;
    }

    computeTheme();

    // Define a cor de fundo do controle. Nao usamos onDraw em containers
    // porque no After Effects ele e desenhado por cima dos filhos e esconde
    // o texto. Se o host nao suportar, o fundo fica no tema padrao.
    function setBg(control, color) {
        if (!color) {
            return;
        }
        try {
            control.graphics.backgroundColor =
                control.graphics.newBrush(control.graphics.BrushType.SOLID_COLOR, color);
        } catch (e) {
            // host sem suporte a fundo customizado
        }
    }

    function setFg(control, color) {
        if (!color) {
            return;
        }
        try {
            control.graphics.foregroundColor =
                control.graphics.newPen(control.graphics.PenType.SOLID_COLOR, color, 1);
        } catch (e) {
            // host sem suporte a cor de texto
        }
    }

    function setFont(control, style, size) {
        try {
            control.graphics.font = ScriptUI.newFont("Arial", style, size);
        } catch (e) {
            // usa a fonte padrao do host
        }
    }

    var TITLE_FONT = "Bacalisties";
    var TITLE_SIZE = 40;

    function makeTitleFont(size) {
        var f = null;
        try {
            f = ScriptUI.newFont(TITLE_FONT, "REGULAR", size);
        } catch (e) {
            f = null;
        }
        if (!f) {
            try {
                f = ScriptUI.newFont("Arial", "BOLD", size);
            } catch (e2) {
                f = null;
            }
        }
        return f;
    }

    // Aplica fonte e cor no nome e garante o tamanho para nao cortar o texto.
    function applyTitle(control, text, color, size) {
        var f = makeTitleFont(size);
        try {
            if (f) {
                control.graphics.font = f;
            }
        } catch (e) {
            // usa a fonte padrao do host
        }
        setFg(control, color);
        try {
            if (f) {
                var d = control.graphics.measureString(text, f);
                if (d && d.width > 0 && d.height > 0) {
                    control.preferredSize = [Math.ceil(d.width) + 6, Math.ceil(d.height) + 8];
                }
            }
        } catch (e2) {
            // medida indisponivel; mantem o tamanho automatico
        }
    }

    function addSection(parent, text) {
        var lbl = parent.add("statictext", undefined, text);
        lbl.alignment = ["fill", "top"];
        setFg(lbl, C_ACCENT_DIM);
        setFont(lbl, "BOLD", 9);
        return lbl;
    }

    // ---- Cabecalho ----
    var header = win.add("group");
    header.alignment = ["fill", "top"];
    header.orientation = "column";
    header.alignChildren = ["fill", "top"];
    header.margins = 14;
    header.spacing = 2;
    setBg(header, C_HEADER_BG);

    var titleRow = header.add("group");
    titleRow.alignment = ["center", "top"];
    titleRow.alignChildren = ["left", "center"];
    titleRow.spacing = 8;

    var titleFlash = titleRow.add("statictext", undefined, "FlasH");
    applyTitle(titleFlash, "FlasH", C_RED, TITLE_SIZE);

    var titleLayer = titleRow.add("statictext", undefined, "LayeR");
    applyTitle(titleLayer, "LayeR", C_WHITE, TITLE_SIZE);

    var subtitle = header.add("statictext", undefined, t("subtitle"));
    subtitle.alignment = ["center", "top"];
    setFg(subtitle, C_MUTED);
    setFont(subtitle, "REGULAR", 10);

    // Botoes de idioma: onClick e mais confiavel que dropdown em painel dockavel.
    var LANG_CODES = ["pt", "en", "es"];
    var LANG_LABELS = ["PT", "EN", "ES"];
    var langButtons = [];

    var langRow = header.add("group");
    langRow.alignment = ["center", "top"];
    langRow.alignChildren = ["center", "center"];
    langRow.spacing = 4;

    var langCaption = langRow.add("statictext", undefined, t("langLabel"));
    setFg(langCaption, C_MUTED);
    setFont(langCaption, "REGULAR", 9);

    for (var li = 0; li < LANG_CODES.length; li++) {
        (function (code, label) {
            var btn = langRow.add("button", undefined, label);
            btn.preferredSize = [36, 22];
            btn.helpTip = t("tipLang");
            btn.onClick = function () {
                saveLang(code);
                applyLanguage();
            };
            langButtons.push({ code: code, label: label, button: btn });
        })(LANG_CODES[li], LANG_LABELS[li]);
    }

    // ---- Comp ativa ----
    var compCard = win.add("group");
    compCard.alignment = ["fill", "top"];
    compCard.orientation = "column";
    compCard.alignChildren = ["fill", "top"];
    compCard.margins = 12;
    compCard.spacing = 2;
    setBg(compCard, C_CARD_BG);

    var compCaption = compCard.add("statictext", undefined, t("activeComp"));
    setFg(compCaption, C_ACCENT);
    setFont(compCaption, "BOLD", 9);

    var compLabel = compCard.add("statictext", undefined, t("noComp"));
    setFg(compLabel, C_TEXT);
    setFont(compLabel, "REGULAR", 11);

    // ---- Criar camadas ----
    var createSectionLbl = addSection(win, t("createLayers"));

    var createRow1 = win.add("group");
    createRow1.alignment = ["fill", "top"];
    createRow1.alignChildren = ["fill", "fill"];
    createRow1.spacing = 8;

    var nullBtn = createRow1.add("button", undefined, t("nullBtn"));
    nullBtn.helpTip = t("tipNull");

    var nullBtn2 = createRow1.add("button", undefined, "+2");
    nullBtn2.preferredSize = [42, 32];
    nullBtn2.helpTip = t("tipNull2");

    var nullBtn3 = createRow1.add("button", undefined, "+3");
    nullBtn3.preferredSize = [42, 32];
    nullBtn3.helpTip = t("tipNull3");

    var createRow2 = win.add("group");
    createRow2.alignment = ["fill", "top"];
    createRow2.alignChildren = ["fill", "fill"];
    createRow2.spacing = 8;

    var solidBtn = createRow2.add("button", undefined, t("solidBtn"));
    solidBtn.helpTip = t("tipSolid");

    var adjBtn = createRow2.add("button", undefined, t("adjustBtn"));
    adjBtn.helpTip = t("tipAdjust");

    var parentChk = win.add("checkbox", undefined, t("parentChk"));
    parentChk.value = PREF_PARENT;
    parentChk.helpTip = t("tipParent");
    parentChk.onClick = function () {
        saveSettings();
    };

    var selectAllBtn = win.add("button", undefined, t("selectAll"));
    selectAllBtn.helpTip = t("tipSelectAll");

    // Um unico botao: adapta a quantidade de Nulls a selecao.
    nullBtn.onClick = function () {
        withComp(function (comp) {
            var selected = getSelectedLayers(comp);
            if (selected.length > 1) {
                addNullPerLayer(comp, parentChk.value);
            } else {
                addNullLayer(comp, parentChk.value);
            }
        });
    };

    nullBtn2.onClick = function () {
        withComp(function (comp) {
            addMultipleNulls(comp, 2, parentChk.value);
        });
    };

    nullBtn3.onClick = function () {
        withComp(function (comp) {
            addMultipleNulls(comp, 3, parentChk.value);
        });
    };

    solidBtn.onClick = function () {
        withComp(function (comp) {
            addSolidLayer(comp);
        });
    };

    adjBtn.onClick = function () {
        withComp(function (comp) {
            addAdjustmentLayer(comp);
        });
    };

    selectAllBtn.onClick = function () {
        withComp(function (comp) {
            for (var i = 1; i <= comp.numLayers; i++) {
                comp.layer(i).selected = true;
            }
        });
    };

    // Redesenho explicito: necessario em paineis dockaveis do After Effects.
    function redraw() {
        try {
            if (win instanceof Window) {
                win.update();
            } else {
                win.layout.layout(true);
                win.layout.resize();
            }
        } catch (e) {
            // layout ainda nao pronto
        }
    }

    // Atualiza todos os textos da interface com o idioma escolhido.
    function applyLanguage() {
        subtitle.text = t("subtitle");
        langCaption.text = t("langLabel");

        for (var li = 0; li < langButtons.length; li++) {
            var item = langButtons[li];
            var active = (item.code === lang);
            item.button.text = active ? "[" + item.label + "]" : item.label;
            item.button.helpTip = t("tipLang");
            setFg(item.button, active ? C_ACCENT : C_TEXT);
        }

        compCaption.text = t("activeComp");
        createSectionLbl.text = t("createLayers");
        nullBtn.text = t("nullBtn");
        nullBtn.helpTip = t("tipNull");
        nullBtn2.helpTip = t("tipNull2");
        nullBtn3.helpTip = t("tipNull3");
        solidBtn.text = t("solidBtn");
        solidBtn.helpTip = t("tipSolid");
        adjBtn.text = t("adjustBtn");
        adjBtn.helpTip = t("tipAdjust");
        parentChk.text = t("parentChk");
        parentChk.helpTip = t("tipParent");
        selectAllBtn.text = t("selectAll");
        selectAllBtn.helpTip = t("tipSelectAll");
        footer.text = SCRIPT_TITLE + " " + VERSION + " - ExtendScript";

        refreshCompLabel();
        redraw();
    }

    function refreshCompLabel() {
        var comp = getActiveComp();
        if (comp) {
            compLabel.text = comp.name + "  (" + comp.width + " x " + comp.height + ")";
        } else {
            compLabel.text = t("noComp");
        }
        redraw();
    }

    try {
        win.onActivate = function () {
            refreshTheme();
        };
    } catch (e) {
        // alguns containers nao suportam onActivate
    }

    // ---- Rodape ----
    var footer = win.add("statictext", undefined, SCRIPT_TITLE + " " + VERSION + " - ExtendScript");
    footer.alignment = ["fill", "top"];
    setFg(footer, C_MUTED);
    setFont(footer, "REGULAR", 9);

    // Reaplica a paleta em todos os controles. Usado na criacao e ao ativar o
    // painel, para refletir o tema claro/escuro atual do After Effects.
    function applyTheme() {
        computeTheme();

        setBg(header, C_HEADER_BG);
        setBg(compCard, C_CARD_BG);

        setFg(titleFlash, C_RED);
        setFg(titleLayer, C_WHITE);
        setFg(subtitle, C_MUTED);
        setFg(langCaption, C_MUTED);
        setFg(compCaption, C_ACCENT);
        setFg(compLabel, C_TEXT);
        setFg(createSectionLbl, C_ACCENT_DIM);
        setFg(footer, C_MUTED);

        for (var ti = 0; ti < langButtons.length; ti++) {
            var tb = langButtons[ti];
            setFg(tb.button, tb.code === lang ? C_ACCENT : C_TEXT);
        }
    }

    function refreshTheme() {
        applyTheme();
        applyLanguage();
    }

    applyTheme();
    applyLanguage();

    // Salva as preferencias ao fechar o painel.
    try {
        win.onClose = function () {
            saveSettings();
            return true;
        };
    } catch (e) {}

    // ---- Exibicao ----
    try {
        win.onResizing = win.onResize = function () {
            try {
                this.layout.resize();
            } catch (e) {
                // layout ainda nao pronto
            }
        };
    } catch (e) {
        // alguns containers nao aceitam esses callbacks
    }

    if (win instanceof Window) {
        try {
            win.layout.layout(true);
        } catch (e) {}
        win.center();
        win.show();
    } else {
        win.layout.layout(true);
        win.layout.resize();
    }

})(this);