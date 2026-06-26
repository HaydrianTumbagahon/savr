# savr

Scaffolded Vite + React + Tailwind project with basic Git and Vercel configs.

Quick start

```bash
npm install
npm run prepare   # sets up husky hooks
npm run dev
```

Build

```bash
npm run build
```

Git setup note

If you get ownership warnings from Git in OneDrive, run:

```bash
git config --global --add safe.directory "C:/Users/htums/OneDrive/Documents/Workspace/savr"
```

Vercel deployment

This project uses `vercel.json` and `npm run build` for production builds. Deploy with:

```bash
vercel --prod
```

If Vercel needs environment variables, add them in the Vercel dashboard or via `vercel env`.
```
