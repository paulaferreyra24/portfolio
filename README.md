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

## CV

`cv/cv.es.html` and `cv/cv.en.html` are the sources of `public/cv/Paula-Ferreyra-CV.pdf` and
`public/cv/Paula-Ferreyra-CV-en.pdf`, the files behind the "Download CV" button on the Spanish
and English pages. Keep both in step. Opened with `?public` they drop the phone number. To
rebuild the Spanish PDF after editing it (Windows, Microsoft Edge; it needs internet to load
the Google Fonts; for the English one, use `cv.en.html` and `Paula-Ferreyra-CV-en.pdf`):

```powershell
& "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\public\cv\Paula-Ferreyra-CV.pdf" "file:///$($PWD -replace '\\','/')/cv/cv.es.html?public"
```
