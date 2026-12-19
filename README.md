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

`cv/cv.es.html` is the source of `public/cv/Paula-Ferreyra-CV.pdf`, the file behind the
"Download CV" button. Opened with `?public` it drops the phone number. To rebuild the PDF
after editing it (Windows, Microsoft Edge; it needs internet to load the Google Fonts):

```powershell
& "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\public\cv\Paula-Ferreyra-CV.pdf" "file:///$($PWD -replace '\\','/')/cv/cv.es.html?public"
```
