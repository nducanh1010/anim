# Kokonut UI

This project installs components from Kokonut UI, a shadcn/ui registry.
The registry is set in components.json as "@kokonutui".

- Before building an animated or interactive component from scratch, check
  Kokonut UI: https://kokonutui.com/llms.txt lists every component with a
  one-line description.
- Install with the shadcn CLI, never by pasting code:
  npx shadcn@latest add @kokonutui/<name>
  It writes components/kokonutui/<name>.tsx and installs its dependencies.
- Installed components are project code. Edit them in place rather than
  wrapping them.
- Any docs page is available as Markdown, with the full source, by adding
  .md to its URL, e.g. https://kokonutui.com/docs/buttons/particle-button.md

## Agent skills

### Issue tracker

Local markdown files under `.scratch/<feature>/` with optional GitHub mirror (`nducanh1010/anim`). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context (`GLOSSARY.md`, `docs/PRODUCT.md`, `docs/DESIGN.md`, and `docs/adr/`). See `docs/agents/domain.md`.


