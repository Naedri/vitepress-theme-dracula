# Dracula Theme Demo

This page shows everything the theme can render. Use the VitePress appearance switch to toggle between the dark Dracula and light Alucard palettes.

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

## Markdown

### Text and inline styles

Lorem ipsum dolor **bold text**, _italic text_, _**bold and italic**_, ~~strikethrough~~, and `inline code` like `const theme = "dracula"`.

Links: [external link to VitePress](https://vitepress.dev/), <https://vitepress.dev/>, and an [internal anchor](#vitepress).

### Headings

The section titles on this page are h2 and h3 headings; the page title is h1.

#### Heading level 4

##### Heading level 5

###### Heading level 6

### Lists

Lorem ipsum dolor sit amet:

- Lorem ipsum dolor sit amet
- Consectetur adipiscing elit
  - Nested item, sed do eiusmod
  - Nested item, tempor incididunt
- Ut labore et dolore magna aliqua

1. First ordered item
2. Second ordered item
3. Third ordered item

### Images

![Dracula palette](/demo-image.svg)

### Blockquotes

> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
>
> > Nested blockquote, sed do eiusmod tempor.

### Code

Inline code: `npm install vitepress-theme-dracula`.

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

```bash
npm install vitepress-theme-dracula
pnpm demo
```

```diff
+ const theme = "dracula"
- const theme = "default"
```

### Tables

| Element     | Example                             | Description |
| ----------- | ----------------------------------- | ----------- |
| Inline code | `const theme = "dracula"`           | Code span   |
| Link        | [VitePress](https://vitepress.dev/) | External    |
| Bold        | **orange**                          | Strong text |

### Horizontal rule

Lorem ipsum dolor sit amet, consectetur adipiscing elit.

---

## VitePress

### Custom containers

::: info
Lorem ipsum info container, sed do eiusmod tempor incididunt.
:::

::: tip
Lorem ipsum tip container, ut labore et dolore magna aliqua.
:::

::: warning
Lorem ipsum warning container, quis nostrud exercitation ullamco.
:::

::: danger
Lorem ipsum danger container, laboris nisi ut aliquip ex ea commodo.
:::

::: details
Lorem ipsum details container, Duis aute irure dolor in reprehenderit.
:::

::: info Custom title
Containers accept a custom title.
:::

::: details Custom summary
Details containers accept a custom summary too.
:::

### Code groups

::: code-group

```js [Config]
export default { theme: "dracula" };
```

```bash [Terminal]
pnpm demo
```

:::

### Importing code snippets

The snippet below is imported with `<<< @/snippets/example.js`:

<<< @/snippets/example.js