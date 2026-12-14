# Ject Markdown highlighting

Color fenced Ject code blocks with the same TextMate grammar used by the Ject VS Code extension. This is separate from the Ject compiler and does not require the Ject CLI.

## Render a Markdown file

From a clone of this repo, using Node.js 22+:

```sh
npm ci
npm test
node cli.mjs sample.md > out.html
```

Open `out.html` in a browser. Use any Markdown input file in place of `sample.md`. A fence beginning with three backticks and `ject` gets light and dark colors automatically. Other fences render as ordinary code. Raw Markdown HTML is disabled. The generated HTML doesn't need scripts, a CDN, or a connection. Use `--fragment` to omit the page wrapper; add the exported `themeCss` to your own site for dark-mode switching.

## Add to an existing Shiki setup

```js
import { createHighlighter } from 'shiki'
import { jectLanguage } from './ject-highlight/index.mjs'

const highlighter = await createHighlighter({
  langs: [jectLanguage],
  themes: ['github-light'],
})
const html = highlighter.codeToHtml('print "Hello, Ject!"', {
  lang: 'ject',
  theme: 'github-light',
})
```

Add `jectLanguage` to your Markdown pipeline's Shiki language list for native fences, or use `createMarkdownRenderer()` from this package to render whole documents. The raw `ject.tmLanguage.json` is also included for other TextMate-compatible integrations.

This does not change Markdown rendered by GitHub.com, DEV, or other managed sites. Those sites choose their own highlighters.

## Grammar provenance

The MIT-licensed grammar is copied unchanged from [vscode-ject at bece252](https://github.com/riffifi/vscode-ject/blob/bece252fb03cbe024d8ebb383083ecdc3e12f6c7/syntaxes/ject.tmLanguage.json). The original license is included.
