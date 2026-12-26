# Contributing to vitepress-theme-dracula

Thank you for your contribution!

## Report a bug or suggest a feature

Open a new issue describing the problem, reproduction steps, environment, and expected behavior.

## Project structure

```text
theme/
  src/            # Sass sources — edit these
    common.scss
    alucard.scss
    dracula.scss
  common.css      # generated, gitignored — do not edit directly
  alucard.css     # generated, gitignored
  dracula.css     # generated, gitignored
```

The `theme/*.css` files are compiled from `theme/src/*.scss` and are never committed. `pnpm install` runs `prepare`, which builds them automatically, so they exist immediately after a fresh clone.

## Making a change

1. Fork the repository and install the dependencies:
   ```sh
   pnpm install
   ```
2. Create a branch for your change.
3. While working on styles, `pnpm demo` rebuilds CSS on every save and serves the demo site with live-reload. Run `pnpm build:css` once if you just need the compiled output without the dev server.
4. Before opening a pull request, check the formatting and package contents:
   ```sh
   pnpm format:check
   npm pack --dry-run
   ```
   `oxfmt` formats `.css`, `.md`, `.json`, `.html`, `.yml`/`.yaml` and JS/TS files — it does not format `.scss`, so format Sass sources by hand. `npm pack --dry-run` runs `prepare` first, so its output reflects a real publish: confirm `theme/common.css`, `theme/alucard.css` and `theme/dracula.css` are present in the listed contents, not just `theme/src/`.
5. Update `README.md` if you change an option or public behavior.
6. Open a pull request describing the changes and checks performed.

## Commit messages

Use the [Conventional Commits](https://www.conventionalcommits.org/) format and reference the issue or feature request in a **footer**:

```text
<type>(<scope>): <description>

Fixes #123
```

- `type`: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`
- `scope` (optional): the component or area affected
- Footer: `Fixes #123` when the change resolves the issue, or `Refs #123` when it only references it. GitHub automatically closes the issue when the commit reaches the default branch, and changelog generators link the reference.

Examples:

```text
feat(theme): add a new color variant

Fixes #12
```

```text
fix(css): correct the dark palette

Fixes #34
```

```text
docs: clarify the local setup steps
```

## License

By contributing, you agree that your contributions will be under the project's existing license.