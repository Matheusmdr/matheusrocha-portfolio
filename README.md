# Portfólio · Matheus Rocha

Portfólio pessoal desenvolvido em Next.js, TypeScript, Tailwind CSS, GSAP, Three.js, tRPC e Drizzle ORM.

## Stack

- **Front-end:** Next.js App Router, React 19, TypeScript, Tailwind CSS, GSAP, Three.js
- **Back-end e API:** tRPC, Zod, Better Auth
- **Banco e Storage:** PostgreSQL, Drizzle ORM, Supabase Storage (com fallback em memória para execução local sem `.env`)
- **Tooling:** Bun, Turborepo, Biome, Varlock

## Rodando localmente

```bash
bun install
bun run dev:web
```

Acesse `http://localhost:3001` no navegador.

## Scripts

- `bun run dev:web` — servidor de desenvolvimento web
- `bun run check` — lint e formatação com Biome
- `bun run check-types` — checagem de tipos TypeScript
- `bun run build` — build de produção
