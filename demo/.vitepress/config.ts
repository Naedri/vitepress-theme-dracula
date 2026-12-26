import process from "node:process";
import { defineConfig } from "vitepress";
import alucard from "vitepress-theme-dracula/shiki/alucard.json" with { type: "json" };

export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  title: "Dracula Demo",
  description: "Testing the Dracula and Alucard themes for VitePress",
  head: [["meta", { name: "color-scheme", content: "light dark" }]],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/Naedri/vitepress-theme-dracula"
      }
    ],
    footer: {
      copyright: "License MIT"
    }
  },
  markdown: {
    theme: {
      light: {
        ...alucard,
        type: "light" as const,
        settings: alucard.tokenColors
      },
      dark: "dracula"
    }
  }
});