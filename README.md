# Portfolio

The portfolio site and CV of Kushagra Kulshrestha, live at [kushagrak.vercel.app](https://kushagrak.vercel.app). Built with React, TypeScript and Vite.

All the text for both lives in [`src/data.ts`](src/data.ts). To swap a project, change its entry there, put its screenshot in `public/shots/` and, if it has one, its video in `public/video/`.

```bash
npm install
npm run dev      # the site at localhost:5173, the CV at /cv.html
npm run cv       # print the CV to public/Kushagra_Kulshrestha_CV.pdf (needs Playwright)
npm run build    # the finished site, in dist/
```

Run `npm run cv` after changing `src/data.ts`, so that the PDF matches the site.
