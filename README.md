# ngchain Docs

Practical documentation for the ngchain stack, published at
[docs.ngchain.org](https://docs.ngchain.org). Built with
[VitePress](https://vitepress.dev).

Division of labor: **docs** (this site) carries guides and the JSON-RPC
reference; the **paper** ([paper.ngchain.org](https://paper.ngchain.org),
separate repo `ngpaper`) carries the formal protocol specification.

## Develop

```sh
npm install
npm run dev      # http://localhost:5173
```

## Build & deploy

```sh
npm run build    # static site into .vitepress/dist
```

The included workflow (`.github/workflows/deploy.yml`) publishes to GitHub
Pages on every push to `main`; `public/CNAME` pins the `docs.ngchain.org`
custom domain (base is `/`).

## Structure

```
index.md                 landing page
guide/index.md           getting started · wallet · contracts · fork tool
rpc/index.md             the JSON-RPC method reference (node + fork tool)
.vitepress/              config + the shared "onchain terminal" theme
```
