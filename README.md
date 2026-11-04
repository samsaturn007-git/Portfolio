# Samuel Dsouza · Portfolio

A Next.js App Router portfolio with TypeScript, Motion, locally bundled fonts, and a procedural Canvas study. The three case-study prototypes run in the browser with sample data.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` to verify changes.

## Deploy to Vercel

1. Commit and push this folder to a Git repository.
2. In Vercel, import the repository as a new project. Set the project root to this folder if it is part of a larger repository.
3. Keep the detected **Next.js** framework preset and Node.js 22. Deploy with the default build settings.

No environment variables or backend services are required. See the [Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Edit the content

Project, experience, and profile information lives in `lib/portfolio.ts`. Prototype data is in `components/project-preview.tsx`, and the hobbies panel is in `components/after-hours.tsx`.

The workbench illustration lives in `public/images/`. The marquee, word reveal,
and link underline are adapted from the [Wensity UI component registry](https://ui.wensity.com/components)
in `components/wensity/`.
