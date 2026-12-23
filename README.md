# Mahmoud Hegazy — Personal Portfolio

A bilingual (**Arabic RTL / English LTR**) executive portfolio built with **React 18**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Move & Run (Works From Any Folder)

This folder is **100% portable** — there are no hardcoded paths anywhere inside the project.

1. Cut or copy the entire `mahmoud-portfolio` folder anywhere you like (Desktop, Documents, `D:\`, `G:\MyProjects\`, etc.).
2. Double-click **`START.bat`** inside the folder — it automatically installs dependencies if missing, opens `http://127.0.0.1:5173/`, and launches the live site.

> Or via terminal inside the folder:
> ```bat
> npm.cmd install
> npm.cmd run dev
> ```

## Quick Customization (Single File)

Edit all text, experience, links, projects, or optional hero background photo in:

```
src/data/portfolio.ts
```

- **Optional hero background photo:** place your image inside `src/assets/`, import it in `src/data/portfolio.ts`, and assign `PROFILE.heroBgUrl`.
- **Update current IT company name / duties:** edit the first item (`id: 'it-role'`) inside `PROFILE.experience`.

## Build & Deploy

```bat
npm.cmd run build
```

Upload the generated `dist/` folder to **Vercel**, **Netlify**, or **GitHub Pages**.
