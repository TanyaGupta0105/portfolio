# portfolio

Tanya Gupta's portfolio. Built with React 19, Vite 8, Tailwind CSS 4 and Motion.

## Run it

    npm run dev

## Change things

- **Text:** everything is in `src/content.ts`.
- **Photos:** drop them in `src/images` using the names listed in `src/images/README.md`.
- **Colours:** at the top of `src/index.css`.

## Install

Vite 8 needs Node 20.19+ or 22.12+. The project carries its own Node 22 as a dev
dependency, so `npm run` commands work even when the system Node is older. If a
fresh `npm install` on an older Node reports a missing native binding, install
with Node 22 instead.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes to GitHub
Pages. In the repository, set Settings > Pages > Source to "GitHub Actions" once.
