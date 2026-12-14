/*
 * ContadorAE.jsx
 * Contador simples para After Effects (ScriptUI Panel)
 * Cria/atualiza um contador animado em camada de texto.
 *
 * Instala\u00e7\u00e3o:
 * 1. Copie este arquivo para:
 *    Windows: C:\Program Files\Adobe\Adobe After Effects <vers\u00e3o>\Support Files\Scripts\ScriptUI Panels\
 *    macOS: /Applications/Adobe After Effects <vers\u00e3o>/Scripts/ScriptUI Panels/
 * 2. (Opcional) Edit > Preferences > Scripting & Expressions
 *    - Ative "Allow Scripts to Write Files and Access Network"
 * 3. Reinicie o After Effects e abra em: Window > ContadorAE.jsx
 */

(function (thisObj) {
    "use strict";

    var SCRIPT_NAME = "Contador AE";
    var SCRIPT_VERSION = "1.4.2";

    function parseNumberInput(str) {
        if (str === null || str === undefined) return NaN;
        var s = String(str).replace(/^\s+|\s+$/g, "").replace(/\s+/g, "");
        if (s === "") return NaN;
        var hasComma = s.indexOf(",") !== -1;
        var hasDot = s.indexOf(".") !== -1;
        if (hasComma && hasDot) {
            s = s.replace(/\./g, "").replace(",", "."); // 1.234,56 -> 1234.56
        } else if (hasComma && !hasDot) {
            s = s.replace(",", ".");
        }
        var n = parseFloat(s);
        return isNaN(n) ? NaN : n;
    }

    function parseTimeToSeconds(str) {
        if (str === null || str === undefined) return NaN;
        var s = String(str).replace(/^\s+|\s+$/g, "");
        if (s === "") return NaN;
        if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);

        var parts = s.split(":");
        if (parts.length < 2 || parts.length > 3) return NaN;

        var nums = [];
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i].replace(/^\s+|\s+$/g, "");
            if (!/^-?\d+(\.\d+)?$/.test(p)) return NaN;
            nums.push(parseFloat(p));
        }
        if (nums.length === 3) return (nums[0] * 3600) + (nums[1] * 60) + nums[2];
        return (nums[0] * 60) + nums[1];
    }

    function escapeForStringLiteral(s) {
        return String(s)
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"')
            .replace(/\r/g, "\\r")
            .replace(/\n/g, "\\n");
    }

    function getActiveComp() {
        var item = app.project.activeItem;
        if (item && item instanceof CompItem) return item;
        return null;
    }

    function findSelectedTextLayer(comp) {
        if (!comp || comp.selectedLayers.length === 0) return null;
        for (var i = 0; i < comp.selectedLayers.length; i++) {
            var lyr = comp.selectedLayers[i];
            if (lyr instanceof TextLayer) return lyr;
        }
        return null;
    }

    function createOrGetTextLayer(comp) {
        var layer = findSelectedTextLayer(comp);
        if (!layer) {
            layer = comp.layers.addText("0");
            layer.name = "Contador";
        }
        return layer;
    }

    function ensureSlider(layer, sliderName) {
        var fx = layer.property("Effects");
        var existing = fx.property(sliderName);
        if (existing) return existing;
        var slider = fx.addProperty("ADBE Slider Control");
        slider.name = sliderName;
        return slider;
    }

    function removeKeyframes(prop) {
        while (prop.numKeys > 0) prop.removeKey(1);
    }

    function pickTimeFormat(secondsValue) {
        var abs = Math.abs(secondsValue);
        if (abs >= 3600) return "HH:MM:SS";
        return "MM:SS";
    }

    function buildNumberExpression(opts) {
        var lines = [];
        lines.push("// Contador AE");
        lines.push("var v = effect(\"" + escapeForStringLiteral(opts.sliderName) + "\")(\"Slider\");");
        lines.push("var decimals = " + opts.decimals + ";");
        lines.push("var prefix = \"" + escapeForStringLiteral(opts.prefix) + "\";");
        lines.push("var suffix = \"" + escapeForStringLiteral(opts.suffix) + "\";");
        lines.push("var thou = \"" + escapeForStringLiteral(opts.thou) + "\";");
        lines.push("var decSep = \"" + escapeForStringLiteral(opts.decSep) + "\";");
        lines.push("function formatNumber(num, dec, thouSep, decSepChar){");
        lines.push("  var sign = num < 0 ? '-' : '';");
        lines.push("  var abs = Math.abs(num);");
        lines.push("  var fixed = abs.toFixed(dec);");
        lines.push("  var parts = fixed.split('.');");
        lines.push("  var intPart = parts[0];");
        lines.push("  var frac = parts.length > 1 ? parts[1] : '';");
        lines.push("  if (thouSep && thouSep.length > 0){");
        lines.push("    var rgx = /(\\d+)(\\d{3})/;");
        lines.push("    while (rgx.test(intPart)) { intPart = intPart.replace(rgx, '$1' + thouSep + '$2'); }");
        lines.push("  }");
        lines.push("  return sign + intPart + (dec > 0 ? (decSepChar + frac) : '');");
        lines.push("}");
        lines.push("prefix + formatNumber(v, decimals, thou, decSep) + suffix;");
        return lines.join("\n");
    }

    function buildTimeExpression(opts) {
        var lines = [];
        lines.push("// Contador AE");
        lines.push("var v = effect(\"" + escapeForStringLiteral(opts.sliderName) + "\")(\"Slider\");");
        lines.push("var fmt = \"" + escapeForStringLiteral(opts.fmt) + "\";");
        lines.push("var prefix = \"" + escapeForStringLiteral(opts.prefix) + "\";");
        lines.push("var suffix = \"" + escapeForStringLiteral(opts.suffix) + "\";");
        lines.push("function pad(n){ n = Math.floor(Math.abs(n)); return (n < 10 ? '0' : '') + n; }");
        lines.push("var sign = v < 0 ? '-' : '';");
        lines.push("var total = Math.floor(Math.abs(v + (v >= 0 ? 0.00001 : -0.00001)));");
        lines.push("var hh = Math.floor(total / 3600);");
        lines.push("var mm = Math.floor((total % 3600) / 60);");
        lines.push("var ss = Math.floor(total % 60);");
        lines.push("var out = '';");
        lines.push("if (fmt === 'HH:MM:SS') out = pad(hh) + ':' + pad(mm) + ':' + pad(ss);");
        lines.push("else if (fmt === 'HH:MM') out = pad(hh) + ':' + pad(mm);");
        lines.push("else if (fmt === 'SS') out = String(total);");
        lines.push("else out = pad(Math.floor(total/60)) + ':' + pad(total%60);");
        lines.push("prefix + sign + out + suffix;");
        return lines.join("\n");
    }

    function buildUI(thisObj) {
        var win = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", SCRIPT_NAME + " v" + SCRIPT_VERSION, undefined, { resizeable: true });

        if (!win) return null;

        win.orientation = "column";
        win.alignChildren = ["fill", "top"];
        win.spacing = 8;
        win.margins = 12;

        var title = win.add("statictext", undefined, SCRIPT_NAME);
        title.alignment = ["fill", "top"];
        title.justify = "center";

        var subtitle = win.add("statictext", undefined, "Contador simples para camada de texto");
        subtitle.alignment = ["fill", "top"];
        subtitle.justify = "center";

        // Tipo
        var typeRow = win.add("group");
        typeRow.orientation = "row";
        typeRow.alignChildren = ["left", "center"];
        typeRow.add("statictext", undefined, "Tipo:");
        var typeDrop = typeRow.add("dropdownlist", undefined, ["N\u00famero", "Dinheiro", "Tempo"]);
        typeDrop.selection = 0;
        typeDrop.preferredSize.width = 180;

        // Valores
        var valPanel = win.add("panel", undefined, "Valores");
        valPanel.alignChildren = ["fill", "top"];
        valPanel.margins = 10;
        valPanel.spacing = 6;

        var rowStart = valPanel.add("group");
        rowStart.orientation = "row";
        rowStart.alignChildren = ["left", "center"];
        rowStart.add("statictext", undefined, "De:");
        var startInput = rowStart.add("edittext", undefined, "0");
        startInput.characters = 12;

        var rowEnd = valPanel.add("group");
        rowEnd.orientation = "row";
        rowEnd.alignChildren = ["left", "center"];
        rowEnd.add("statictext", undefined, "At\u00e9:");
        var endInput = rowEnd.add("edittext", undefined, "100");
        endInput.characters = 12;

        var rowDur = valPanel.add("group");
        rowDur.orientation = "row";
        rowDur.alignChildren = ["left", "center"];
        rowDur.add("statictext", undefined, "Dura\u00e7\u00e3o (s):");
        var durInput = rowDur.add("edittext", undefined, "2");
        durInput.characters = 8;

        var hint = valPanel.add("statictext", undefined, "Tempo: use segundos (90) ou HH:MM:SS.");
        hint.visible = false;

        // Formato simples
        var fmtPanel = win.add("panel", undefined, "Formato (opcional)");
        fmtPanel.alignChildren = ["fill", "top"];
        fmtPanel.margins = 10;
        fmtPanel.spacing = 6;

        var rowPrefix = fmtPanel.add("group");
        rowPrefix.orientation = "row";
        rowPrefix.alignChildren = ["left", "center"];
        rowPrefix.add("statictext", undefined, "Prefixo:");
        var prefixInput = rowPrefix.add("edittext", undefined, "");
        prefixInput.characters = 10;
        prefixInput.helpTip = "Ex.: R$, US$, +";

        var rowSuffix = fmtPanel.add("group");
        rowSuffix.orientation = "row";
        rowSuffix.alignChildren = ["left", "center"];
        rowSuffix.add("statictext", undefined, "Sufixo:");
        var suffixInput = rowSuffix.add("edittext", undefined, "");
        suffixInput.characters = 10;
        suffixInput.helpTip = "Ex.: %, km, pts, s";

        // Bot\u00f5es
        var btnRow = win.add("group");
        btnRow.orientation = "row";
        btnRow.alignChildren = ["fill", "center"];
        var createBtn = btnRow.add("button", undefined, "Criar / Atualizar");
        var invertBtn = btnRow.add("button", undefined, "Inverter");
        invertBtn.preferredSize.width = 80;

        var statusText = win.add("statictext", undefined, "Pronto.");
        statusText.alignment = ["fill", "top"];

        function setStatus(msg) { statusText.text = msg; }

        function updateUIForType() {
            var t = typeDrop.selection ? typeDrop.selection.index : 0;
            var isTime = (t === 2);
            hint.visible = isTime;

            if (t === 1) { // Dinheiro
                if (String(prefixInput.text).replace(/^\s+|\s+$/g, "") === "") prefixInput.text = "R$ ";
                if (String(startInput.text) === "0" && String(endInput.text) === "100") endInput.text = "1234,56";
            } else if (t === 0) { // N\u00famero
                if (String(prefixInput.text) === "R$ " && String(suffixInput.text) === "") prefixInput.text = "";
            } else if (t === 2) { // Tempo
                if (String(endInput.text) === "100" || String(endInput.text) === "1234,56") endInput.text = "90";
            }
            try { win.layout.layout(true); } catch (e) {}
        }

        function applyCounter() {
            var comp = getActiveComp();
            if (!comp) {
                alert("Abra uma composi\u00e7\u00e3o ativa antes de criar o contador.");
                setStatus("Nenhuma composi\u00e7\u00e3o ativa.");
                return;
            }

            var typeIdx = typeDrop.selection ? typeDrop.selection.index : 0;
            var isTime = (typeIdx === 2);
            var isMoney = (typeIdx === 1);

            var startRaw = startInput.text;
            var endRaw = endInput.text;
            var dur = parseNumberInput(durInput.text);

            if (isNaN(dur) || dur <= 0) {
                alert("A dura\u00e7\u00e3o deve ser maior que zero.");
                return;
            }

            var startVal, endVal;
            if (isTime) {
                startVal = parseTimeToSeconds(startRaw);
                endVal = parseTimeToSeconds(endRaw);
            } else {
                startVal = parseNumberInput(startRaw);
                endVal = parseNumberInput(endRaw);
            }

            if (isNaN(startVal) || isNaN(endVal)) {
                alert(isTime ? "Valores de tempo inv\u00e1lidos. Use segundos ou HH:MM:SS." : "Valores num\u00e9ricos inv\u00e1lidos.");
                return;
            }

            var prefix = String(prefixInput.text);
            var suffix = String(suffixInput.text);
            var decimals = isMoney ? 2 : 0;
            var thou = (isMoney || Math.abs(endVal) >= 10000) ? "." : "";
            var decSep = ",";

            // Se o usu\u00e1rio digitou n\u00famero com ponto decimal (ex.: 12.5) e n\u00e3o \u00e9 dinheiro, mostra decimal
            if (!isMoney && !isTime) {
                var sRaw = String(endRaw).replace(/^\s+|\s+$/g, "");
                if (sRaw.indexOf(",") !== -1 || sRaw.indexOf(".") !== -1) {
                    var norm = sRaw.replace(",", ".");
                    var parts = norm.split(".");
                    if (parts.length > 1 && parts[1].length > 0) {
                        decimals = Math.min(parts[1].length, 4);
                        thou = "";
                        decSep = (sRaw.indexOf(",") !== -1) ? "," : ".";
                    }
                }
            }

            var timeFmt = isTime ? pickTimeFormat(Math.max(Math.abs(startVal), Math.abs(endVal))) : "MM:SS";

            app.beginUndoGroup("Contador AE");
            try {
                var layer = createOrGetTextLayer(comp);
                var sourceText = layer.property("Source Text");
                if (!sourceText) {
                    alert("A camada selecionada n\u00e3o possui texto.");
                    return;
                }

                var sliderName = isTime ? "Contador Tempo (s)" : "Contador Valor";
                var sliderFx = ensureSlider(layer, sliderName);
                var sliderProp = sliderFx.property("Slider");

                try { sliderProp.setValue(startVal); } catch (eSet) {}
                removeKeyframes(sliderProp);
                sliderProp.setValueAtTime(0, startVal);
                sliderProp.setValueAtTime(dur, endVal);

                // Suaviza\u00e7\u00e3o padr\u00e3o
                var e1 = new KeyframeEase(0, 33.333);
                var e2 = new KeyframeEase(0, 33.333);
                sliderProp.setTemporalEaseAtKey(1, [e1], [e2]);
                sliderProp.setTemporalEaseAtKey(2, [e1], [e2]);

                var expr = isTime
                    ? buildTimeExpression({ sliderName: sliderName, fmt: timeFmt, prefix: prefix, suffix: suffix })
                    : buildNumberExpression({ sliderName: sliderName, decimals: decimals, prefix: prefix, suffix: suffix, thou: thou, decSep: decSep });

                try {
                    var td = sourceText.value;
                    td.text = "0";
                    sourceText.setValue(td);
                } catch (eSetText) {}

                sourceText.expression = expr;
                layer.name = isTime ? "Contador Tempo" : (isMoney ? "Contador Dinheiro" : "Contador N\u00famero");

                try {
                    for (var i = 1; i <= comp.numLayers; i++) comp.layer(i).selected = false;
                    layer.selected = true;
                } catch (eSel) {}

                setStatus("Contador criado/atualizado.");
            } catch (err) {
                alert("Erro ao criar contador: " + err.toString());
                setStatus("Erro ao criar contador.");
            } finally {
                app.endUndoGroup();
            }
        }

        typeDrop.onChange = updateUIForType;

        createBtn.onClick = function () {
            try { applyCounter(); } catch (e) { alert("Erro: " + e.toString()); }
        };

        invertBtn.onClick = function () {
            try {
                var a = startInput.text;
                startInput.text = endInput.text;
                endInput.text = a;
                setStatus("Valores invertidos.");
            } catch (e) { alert("Erro: " + e.toString()); }
        };

        updateUIForType();

        win.onResizing = win.onResize = function () {
            try { this.layout.resize(); } catch (e) {}
        };

        return win;
    }

    try {
        var myWin = buildUI(thisObj);
        if (myWin instanceof Window) {
            myWin.center();
            myWin.show();
        } else if (myWin) {
            myWin.layout.layout(true);
        }
    } catch (err) {
        alert("Erro ao iniciar o Contador AE: " + err.toString());
    }

})(this);
