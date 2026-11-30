# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root.
- **`docs/adr/`**: read ADRs that touch the area you're about to work in.
- **`docs/PRODUCT.md`** & **`docs/DESIGN.md`**: product vision, brand personality, and Apple macOS design system constraints.

If any of these files don't exist, proceed silently without halting.

## File structure

Single-context repo:

```
/
├── GLOSSARY.md
├── docs/adr/
├── docs/PRODUCT.md
├── docs/DESIGN.md
├── docs/agents/
│   ├── issue-tracker.md
│   └── domain.md
└── components/
    ├── kokonutui/
    ├── os/
    └── ui/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in `GLOSSARY.md`, `PRODUCT.md`, and `DESIGN.md`. Don't drift to synonyms the glossary explicitly avoids.

## Flag ADR conflicts

If your output contradicts an existing ADR or core design principles (e.g. anti-references like SaaS-cream or over-animation in `PRODUCT.md`), surface it explicitly rather than silently overriding.
