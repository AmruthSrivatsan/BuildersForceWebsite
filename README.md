# BuildersForce.ai Website

Production website for **[buildersforce.ai](https://www.buildersforce.ai/)**, built with React 18, Vite 6, React Router 7, and Lenis.

## Quick Start

```bash
npm install
npm run dev      # Local preview at http://localhost:5173
npm run build    # Production build check (required before opening a PR)
```

## Contributing & Working with LLMs

Before making any changes, read **[AGENTS.md](./AGENTS.md)** — it contains the full KT handoff, theme/design lock, reusable component guide, content schemas (`src/data/content.js`), and PR workflow.

### Key Rules
* **Additive & UI-only:** Do not refactor or modify existing core components, scroll/canvas infrastructure, or `:root` theme tokens.
* **Branch & PR workflow:** Create a feature branch off `main` and open a Pull Request. Vercel automatically generates a live Preview URL for every PR; merging to `main` auto-deploys to `https://www.buildersforce.ai/`.
