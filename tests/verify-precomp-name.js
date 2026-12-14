/*
  Verifica a nomeacao do SmartPreComp (Node.js).
  Executar:
    node tests/verify-precomp-name.js
    node tests/verify-precomp-name.js "<caminho do SmartPreComp.jsx instalado>"
*/
"use strict";

const fs = require("fs");
const path = require("path");
const assert = require("assert");

const alvo = process.argv[2] || path.join(__dirname, "..", "arquivos", "SmartPreComp-v2.3.jsx");
const code = fs.readFileSync(alvo, "utf8");

function extract(nome) {
  const re = new RegExp("  function " + nome + "\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}");
  const achou = code.match(re);
  if (!achou) throw new Error("funcao nao encontrada: " + nome);
  return achou[0];
}

function apiCom(cfg) {
  const fontes = ["trim", "escapeRegExp", "cleanLayerName", "buildName"].map(extract).join("\n");
  return new Function("CFG", fontes + "\nreturn { trim: trim, cleanLayerName: cleanLayerName, buildName: buildName }; ")(cfg);
}

const cfgPadrao = { prefix: "PRE_", stripFileExtension: true, limitName: 31 };
const api = apiCom(cfgPadrao);

let passou = 0;
function ok(nome, fn) {
  fn();
  passou++;
  console.log("  ok - " + nome);
}

function camada(nome, index) {
  return { name: nome, index: index || 1 };
}
function nomear(lista) {
  return api.buildName(lista.map(function (n, i) { return camada(n, i + 1); }));
}

console.log("SmartPreComp - nomeacao (" + path.basename(alvo) + ")");

ok("mantem PRE_ uma unica vez", function () {
  assert.strictEqual(api.cleanLayerName("PRE_Titulo"), "Titulo");
  assert.strictEqual(api.cleanLayerName("PRE_PRE_Titulo"), "Titulo");
  assert.strictEqual(api.cleanLayerName("PRE_PRE_PRE_Titulo"), "Titulo");
});

ok("remove contadores antigos", function () {
  assert.strictEqual(api.cleanLayerName("PRE_Titulo +2"), "Titulo");
  assert.strictEqual(api.cleanLayerName("PRE_Titulo +2 +1"), "Titulo");
  assert.strictEqual(api.cleanLayerName("PRE_Titulo+3+2"), "Titulo");
});

ok("remove extensao do arquivo", function () {
  assert.strictEqual(api.cleanLayerName("PRE_Cena.mov"), "Cena");
});

ok("nome final nao duplica", function () {
  assert.strictEqual(nomear(["PRE_Titulo +2"]), "PRE_Titulo");
  assert.strictEqual(nomear(["PRE_PRE_Titulo +2 +1"]), "PRE_Titulo");
});

ok("contador corresponde a selecao atual", function () {
  assert.strictEqual(nomear(["PRE_Titulo +2 +1", "B", "C"]), "PRE_Titulo +2");
  assert.strictEqual(nomear(["Titulo", "B"]), "PRE_Titulo +1");
});

ok("e idempotente ao rodar de novo", function () {
  const primeira = nomear(["PRE_PRE_Titulo +2 +1", "B", "C"]);
  const segunda = nomear([primeira, "B", "C"]);
  assert.strictEqual(segunda, "PRE_Titulo +2");
});

ok("aceita prefixo customizado", function () {
  const custom = apiCom({ prefix: "FX_", stripFileExtension: true, limitName: 31 });
  assert.strictEqual(custom.cleanLayerName("PRE_FX_FX_Titulo +2"), "Titulo");
});

ok("sem prefixo tambem limpa PRE_", function () {
  const sem = apiCom({ prefix: "", stripFileExtension: true, limitName: 31 });
  assert.strictEqual(sem.buildName([camada("PRE_PRE_Titulo +2")]), "Titulo");
});

ok("respeita o limite de caracteres", function () {
  const curto = apiCom({ prefix: "PRE_", stripFileExtension: true, limitName: 10 });
  assert.ok(curto.buildName([camada("PRE_UmNomeMuitoLongo")]).length <= 10);
});

ok("nunca gera nome vazio", function () {
  assert.strictEqual(api.cleanLayerName("PRE_"), "Pre Comp");
});

console.log("\nTodos os " + passou + " testes de nomeacao passaram.");
