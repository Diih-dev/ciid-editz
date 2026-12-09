# Portfólio — guia rápido

**Publicado em:** <https://ciid-editz.netlify.app>  
**Espelho (GitHub Pages):** <https://diih-dev.github.io/ciid-editz/>

Site estático (HTML + CSS + JavaScript puros), sem instalação e sem build.
Todo o conteúdo fica em **`data/projetos.js`** — você adiciona um projeto ali e ele aparece no site.

## Ver o site

- **Mais simples:** dê duplo clique em `index.html`.
- **Com servidor local** (recomendado para testar downloads):

  ```powershell
  python -m http.server 8123 --directory site
  ```

  Depois abra <http://localhost:8123>.

## O que personalizar primeiro

Abra `data/projetos.js`:

1. **`SITE_CONFIG`** — nome/marca, papel, bio, e-mail e redes sociais.
   - Redes com `url: ""` ficam escondidas; preencha para exibir.
   - O e-mail já está configurado em `SITE_CONFIG.email` (`nsiideoficial@gmail.com`); troque se precisar.
2. **`CATEGORIAS`** — as categorias dos filtros (Todos, Scripts, Extensões CEP, Utilitários).
3. **`PROJETOS`** — a lista de projetos (já vem com os 5 seus preenchidos).

Cores, fontes e espaçamentos ficam em `css/style.css`, no bloco `:root` (topo do arquivo).

## Adicionar um projeto

Copie este modelo e cole dentro da lista `window.PROJETOS` (no final, antes do `];`):

```js
{
  id: "meu-projeto",                   // único, sem espaços/acentos
  titulo: { pt: "Meu Projeto", en: "My Project" },
  categoria: "scripts",                // scripts | extensoes | utilitarios
  ano: 2026,
  versao: "1.0.0",
  destaque: true,                      // aparece primeiro e ganha o selo
  capa: "img/covers/meu-projeto.svg",  // 1200×750 (16:10) funciona melhor
  video: "video/meu-projeto.mp4",      // opcional: preview mudo no hover
  resumo: {
    pt: "Uma frase curta que aparece no card.",
    en: "A short sentence shown on the card."
  },
  descricao: {
    pt: ["Primeiro parágrafo da página do projeto.", "Segundo parágrafo."],
    en: ["First paragraph of the project page.", "Second paragraph."]
  },
  recursos: {
    pt: ["Primeiro recurso", "Segundo recurso"],
    en: ["First feature", "Second feature"]
  },
  tags: ["After Effects", "ExtendScript"],
  links: [
    {
      tipo: "download",
      url: "arquivos/Meu-Projeto-v1.0.0.zip",
      rotulo: { pt: "Baixar (.zip)", en: "Download (.zip)" }
    },
    {
      tipo: "link",
      url: "https://github.com/",
      rotulo: { pt: "Ver no GitHub", en: "View on GitHub" }
    }
  ]
}
```

Regras rápidas:

- O `id` precisa ser único. Ele vira a URL `#/projeto/meu-projeto`.
- `categoria` deve existir em `CATEGORIAS`.
- Todo texto aceita `{ pt, en }`. Se faltar inglês, o site usa o português.
- `tipo: "download"` baixa o arquivo; `tipo: "link"` abre em nova aba.
- `url: ""` deixa o botão desativado com “Link em breve” — foi o caso do SmartRender (instalador de ~129 MB, grande demais para o site).
- Para adicionar uma categoria, inclua um item em `CATEGORIAS` com um `id` novo.

### Arquivos de download

Coloque o arquivo em `arquivos/` e aponte a URL relativa:

```
arquivos/FlasH_LayeR.jsx
arquivos/Label-Studio-v1.0.0.zip
```

### Capas

- Formato recomendado: **1200×750 px**, proporção 16:10.
- Aceita SVG, PNG, JPG ou WebP em `img/covers/`.
- Para criar uma capa nova, copie um dos SVGs existentes e troque as cores/formas — não depende de nenhuma ferramenta.

### Vídeos de preview (opcional)

- Coloque o arquivo em `video/` e adicione `video: "video/meu-projeto.mp4"` ao projeto.
- Formato recomendado: MP4 (H.264), 1200×750, ~6 s, sem áudio e até ~500 KB.
- Na grade, o card mostra a capa e toca o vídeo no hover. Na página do projeto, o vídeo toca automaticamente quando a capa grande está visível.
- Com “reduzir movimento” ativado, fica só a capa estática.
- Sem o campo `video`, o card continua usando a capa com a animação suave.

## Publicar na internet (grátis)

O site é só uma pasta de arquivos; qualquer hospedagem estática funciona.

### Opção 1 — Netlify Drop (mais fácil)

1. Acesse <https://app.netlify.com/drop> e faça login (conta grátis).
2. Arraste a pasta **`site`** (ou o arquivo `site-publish.zip` que preparei na pasta do projeto) para a área indicada.
3. Pronto: você recebe um endereço tipo `nome-aleatorio.netlify.app` com HTTPS.
4. Para trocar o nome: **Site configuration → Site details → Change site name** (ex.: `ciid-editz.netlify.app`).
5. Para usar domínio próprio: **Site configuration → Domain management → Add a domain**.
6. Para atualizar depois: volte ao painel do site, abra **Deploys** e arraste a pasta/ZIP de novo.

### Atualizar o site publicado (já está no ar)

Endereço atual: <https://ciid-editz.netlify.app>

**Jeito mais rápido (Windows):** na pasta do projeto, rode:

```powershell
.\publicar.ps1
```

O script recria o `site-publish.zip` e envia para o Netlify automaticamente, mostrando o link no final.

Para isso funcionar ele lê o token em `%USERPROFILE%\.netlify-token` (criado em **User settings → Applications → Personal access tokens**). O token atual expira em **08/12/2026** — depois disso, gere outro e substitua o conteúdo do arquivo.

**Sem o script:** no painel do Netlify, abra o projeto `ciid-editz` → aba **Deploys** → arraste o `site-publish.zip` (ou a pasta `site`) na área de upload.

> Se o Netlify recusar o envio por limite de créditos da conta, use o espelho do GitHub Pages abaixo.

### Atualizar o espelho (GitHub Pages)

O espelho fica em <https://diih-dev.github.io/ciid-editz/> e usa o repositório `Diih-dev/ciid-editz`. Para atualizar:

```powershell
.\publicar-github.ps1
```

O script copia o conteúdo de `site` para o repositório, faz commit e envia. O GitHub Pages republica sozinho em ~1 minuto. Ele lê o token de `%USERPROFILE%\.github-token`.

### Opção 2 — Vercel

Instale a CLI e rode dentro de `site`:

```powershell
npx vercel
```

### Opção 3 — GitHub Pages

O espelho já está publicado em <https://diih-dev.github.io/ciid-editz/> usando o repositório `Diih-dev/ciid-editz` (branch `main`, pasta raiz).

Para atualizar, rode `.\publicar-github.ps1` na pasta do projeto. Se quiser publicar em outro lugar, os caminhos relativos atuais já funcionam em subpasta.

### Arquivos grandes

Hospedagens estáticas costumam limitar arquivos a ~100 MB. O **SmartRender Pack (~129 MB)** já está resolvido assim:

- Instalador: <https://github.com/Diih-dev/smartrender-pack/releases/download/v0.2/SmartRender-Pack-v0.2-Setup.exe>
- Release: <https://github.com/Diih-dev/smartrender-pack/releases/tag/v0.2>

Para publicar uma versão nova:

**Automático (recomendado):** na pasta do projeto, rode:

```powershell
.\novo-release.ps1 -Versao 0.3 -Arquivo "SmartRender Pack v0.3 Setup.exe"
```

O script cria a tag/release `v0.3` no GitHub, envia o instalador, atualiza o `versao`, os links e o tamanho em `data/projetos.js` e publica o site no Netlify. Na primeira vez ele pede para autorizar o GitHub pelo navegador e salva o acesso em `%USERPROFILE%\.github-token`.

Extras: `-Simular` mostra o que seria feito sem alterar nada; `-NaoPublicar` para no GitHub, sem publicar o site; `-Tag v0.3-beta` usa uma tag diferente.

**Manual:**

1. No repositório `smartrender-pack`, abra **Releases → Draft a new release**.
2. Crie a tag (ex.: `v0.3`), anexe o novo `.exe` e publique.
3. Copie o link do arquivo anexado e atualize o `url` do projeto SmartRender em `data/projetos.js`. Links `https://...` abrem em nova aba automaticamente (o site detecta links externos).

## Estrutura

```
site/
├─ index.html              ← estrutura das páginas
├─ 404.html                ← página "não encontrado" (Netlify usa automático)
├─ netlify.toml            ← cabeçalhos de segurança para o Netlify
├─ robots.txt              ← permite indexação por buscadores
├─ LEIA-ME.md              ← este guia
├─ css/style.css           ← visual (cores, tipografia, layout)
├─ js/app.js               ← idioma, busca, filtros e rotas
├─ data/projetos.js        ← TODO O CONTEÚDO (edite aqui)
├─ img/
│  ├─ favicon.svg
│  └─ covers/              ← capas dos projetos
└─ arquivos/               ← downloads (.jsx, .zip, guias)
```

## Observações

- **Idioma:** o site abre em português ou inglês conforme o navegador; o botão PT/EN fica salvo no `localStorage`.
- **Busca:** procura em título, resumo, tags e categoria, ignorando acentos.
- **Rotas:** cada projeto tem URL própria (`#/projeto/id`), então o botão voltar do navegador funciona.
- **Acessibilidade:** navegação por teclado, foco visível, textos alternativos e respeito a “reduzir movimento”.
- Depois de editar `data/projetos.js`, basta atualizar a página — não há etapa de compilação.
