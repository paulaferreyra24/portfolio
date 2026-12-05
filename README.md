# portfolio

Paula Ferreyra's portfolio: projects with case studies, in Spanish and English. Next.js 16,
Tailwind and Motion; project content lives in `src/content/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /es)
npm run lint
npm run build
```

## Container image

`Dockerfile` builds a standalone Next.js server on :3000. The production setup lives in the
separate `deploy` repository.
