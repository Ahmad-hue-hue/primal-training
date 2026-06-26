# Primal Training

Performance-driven gym landing site built from the Figma **Performance-Driven Gym (Community)** template. Implemented with Next.js, Tailwind CSS v4, and a mobile-first responsive layout.

## Pages

- `/` — Home
- `/about` — About Us
- `/reserve` — Book a Session

## Stack

- [Bun](https://bun.sh) (runtime & package manager)
- Next.js 16 (App Router)
- Tailwind CSS v4
- TypeScript
- Vitest + Testing Library

## Development

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
bun run lint
bun run test
bun run test:run
bun run build
bun run start
```

## CI

GitHub Actions runs lint, tests, and production build on pushes and pull requests to `main` using Bun.

## Deploy

This project is configured for Vercel with Bun. Connect the GitHub repository in the Vercel dashboard, or deploy with:

```bash
bunx vercel --prod
```
