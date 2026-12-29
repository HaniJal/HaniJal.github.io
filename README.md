# Portfolio of Haniyeh Jalayeri

Live at [hanijal.github.io](https://hanijal.github.io). Built with React, TypeScript and Vite.

The moving background is made of lines from my own projects. It pauses with a button and respects reduced-motion settings.

## Run it

```bash
npm install
npm run dev
```

## Change it

- Text, projects and jobs: `src/content.ts`
- Colours and layout: `src/styles.css`
- Resume PDF: `public/assets/Haniyeh_Jalayeri_Resume.pdf`

`npm run build` writes both pages as complete HTML in `dist/`, so search engines and link previews can read them without JavaScript. Every push to `main` is built and published by `.github/workflows/deploy.yml`.
