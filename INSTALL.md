# Installation

## 1. Install the package

```bash
npm install vitepress-theme-dracula
```

## 2. Register the theme

In `.vitepress/theme/index.ts`:

```ts
import DefaultTheme from "vitepress/theme";
import "vitepress-theme-dracula/theme/common.css";
import "vitepress-theme-dracula/theme/alucard.css";
import "vitepress-theme-dracula/theme/dracula.css";

export default DefaultTheme;
```

## 3. Inject the theme

In `.vitepress/config.ts`:

```ts
import { defineConfig } from "vitepress";
import alucard from "vitepress-theme-dracula/shiki/alucard.json";

export default defineConfig({
  head: [["meta", { name: "color-scheme", content: "light dark" }]],
  markdown: {
    theme: {
      light: alucard,
      dark: "dracula"
    }
  }
});
```

The theme provides two palettes: **Dracula** (dark) and **Alucard** (light), switched via VitePress's `.dark` class. Import `common.css` and both palette stylesheets in the order shown above. Code highlighting uses the included `alucard` theme in light mode and the `dracula` one in dark mode.