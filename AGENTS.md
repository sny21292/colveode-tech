<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project structure

- `src/app/` holds routes only, in route groups. The one group today is `(marketing)`; add `(auth)` or `(app)` when the site gets a login. A `page.tsx` has only metadata, params, redirect or permission checks, and one component. No markup or styling.
- `src/components/Marketing/<Page>/` holds one folder per page, main code in `index.tsx`. Add files beside it only when `index.tsx` gets too long. Data, hooks, forms and server actions used by one page stay in that page’s folder.
- `src/components/Layout/` holds the header, footer and other page frames. `src/components/Shared/` holds parts used by two or more pages. `src/components/ui/` holds shadcn/ui components only.
- `src/data/` holds fixed content. `src/lib/` holds logic (database, email, SEO, analytics). `src/lib/domain/` holds shared types and validation.
- Server Components by default. Put `"use client"` only on the small parts that need it.
- Check login and permissions on the server wherever private data is read or changed.
- Component folders are PascalCase, files are kebab-case, hooks are `use-something.ts`.
- Create only the folders you need. Remove dead code, and leave no re-export files behind when you move something.
- Ask before adding a dependency.
