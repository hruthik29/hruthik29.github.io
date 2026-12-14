# Portfolio

Personal site of Hruthik Narayan Sarva: **https://hruthik29.github.io** One static page built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

- Edit projects, jobs, links and tools in `src/data/site.ts`.
- The résumé is `resume/resume.html`. Print it to PDF from Chrome, save it in `public/` and name it in `links.resume`.
- The dots are in `src/particles.js`, and each project's animation is in `src/demos.js`. A new project needs an
  animation there with the same name as its anchor, such as `usage-billing`.
- `src/data/drains.json` holds the storm drains around uptown Charlotte, from the
  [DeepPipe](https://github.com/hruthik29/DeepPipe_Project) dataset, as line segments in a 160 x 90 box.
