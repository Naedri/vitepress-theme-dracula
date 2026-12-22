# Dracula and Alucard for VitePress

A VitePress theme with a dark Dracula interface and a light Alucard interface. The switch uses the `.dark` class already managed by VitePress.

## Installation

```bash
npm install vitepress-theme-dracula
```

## Usage

In `.vitepress/theme/index.ts`:

```ts
import DefaultTheme from "vitepress/theme";
import "vitepress-theme-dracula/theme/dracula.css";

export default DefaultTheme;
```

In `.vitepress/config.mts`:

```ts
import { defineConfig } from "vitepress";

export default defineConfig({
  head: [["meta", { name: "color-scheme", content: "light dark" }]],
  markdown: {
    theme: {
      light: "github-light",
      dark: "dracula"
    }
  }
});
```

Alucard is applied to the interface. Shiki does not provide an Alucard theme: `github-light` is used in light mode as the default fallback, not as the closest Shiki theme to Alucard. Code syntax highlighting uses `dracula` in dark mode.

## Palettes

- Dark: Dracula (`#282A36`, `#F8F8F2`, `#BD93F9`, etc.).
- Light: Alucard (`#FFFBEB`, `#1F1F1F`, `#644AC9`, etc.).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) to install the dependencies, validate the package, and propose a change.

## License

[MIT License](./LICENSE)