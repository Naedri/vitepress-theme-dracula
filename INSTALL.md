# Installation

## 1. Install the package

```bash
npm install vitepress-theme-dracula
```

## 2. Register the theme

In `.vitepress/theme/index.ts`:

```ts
import DefaultTheme from "vitepress/theme";
import "vitepress-theme-dracula/theme/dracula.css";

export default DefaultTheme;
```

## 3. Configure in `.vitepress/config.mts`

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

The theme provides two palettes: **Dracula** (dark) and **Alucard** (light), switched via VitePress's `.dark` class. Code highlighting uses `dracula` in dark mode; `github-light` is the light-mode fallback (Shiki has no Alucard equivalent).