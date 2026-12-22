# Contributing to vitepress-theme-dracula

Thank you for your contribution!

## Report a bug or suggest a feature

Open a new issue describing the problem, reproduction steps, environment, and expected behavior.

## Making a change

1. Fork the repository and install the dependencies:
   ```sh
   pnpm install
   ```
2. Create a branch for your change.
3. Before opening a pull request, check the formatting and package contents:
   ```sh
   pnpm format:check
   npm pack --dry-run
   ```
4. Update `README.md` if you change an option or public behavior.
5. Open a pull request describing the changes and checks performed.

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