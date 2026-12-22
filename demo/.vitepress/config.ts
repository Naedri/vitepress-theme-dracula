import process from "node:process";
import { defineConfig } from "vitepress";

export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  title: "Dracula Demo",
  description: "Testing the Dracula and Alucard themes for VitePress",
  head: [["meta", { name: "color-scheme", content: "light dark" }]],
  markdown: {
    theme: {
      light: "github-light",
      dark: "dracula"
    }
  }
});