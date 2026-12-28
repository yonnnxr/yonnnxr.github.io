# Portfólio de Carlos Eduardo Borges (kernely)

Site em [yonnnxr.github.io](https://yonnnxr.github.io), em português e inglês, com tema claro e escuro.

Astro, TypeScript, CSS e GSAP. Precisa do Node 22 ou mais novo.

```bash
npm install
npm run dev
```

## Onde mexer

| O quê | Onde |
|---|---|
| Textos, reportagens, cargos e cursos | `src/content.ts` (cada texto tem `pt` e `en`) |
| Fotos | `src/assets/` |
| Estrutura da página | `src/components/Page.astro` |
| Visual | `src/styles/site.css` |
| Animações, tema e idioma | `src/scripts/site.ts` |
| Currículo em PDF | `curriculo/gerar.py`, depois `python3 curriculo/gerar.py` (usa o Google Chrome) |

## Publicação

Cada push na `main` publica no GitHub Pages por `.github/workflows/deploy.yml`.
