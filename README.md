# rodrigohe.ca

Personal website built with [Astro](https://astro.build) and Tailwind CSS v4, deployed as a static site to GitHub Pages.

## Commands

| Command        | Action                                       |
| :------------- | :------------------------------------------- |
| `pnpm install` | Install dependencies                         |
| `pnpm dev`     | Start local dev server at `localhost:4321`   |
| `pnpm build`   | Type-check (`astro check`) and build `./dist` |
| `pnpm preview` | Preview the production build locally         |

## Editing Content

All personal info, experience, education, skills, and projects live in [`src/data/profile.ts`](./src/data/profile.ts). Both `/` and `/resume` read from that single file.
