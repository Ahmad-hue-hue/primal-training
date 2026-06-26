# Primal Training

Performance-driven gym landing site built from the Figma **Performance-Driven Gym (Community)** template. Implemented with Next.js, Tailwind CSS v4, and a mobile-first responsive layout.

## Pages

- `/` — Home
- `/about` — About Us
- `/reserve` — Book a Session

## Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- TypeScript
- Vitest + Testing Library

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run lint
npm run test
npm run test:run
npm run build
npm run start
```

## CI

GitHub Actions runs lint, tests, and production build on pushes and pull requests to `main`.

## Deploy

This project is configured for Vercel. Connect the GitHub repository in the Vercel dashboard, or deploy with:

```bash
npx vercel --prod
```
