import { readFileSync } from 'node:fs';
import MarkdownIt from 'markdown-it';
import { createHighlighter } from 'shiki';

const grammar = JSON.parse(readFileSync(new URL('./ject.tmLanguage.json', import.meta.url), 'utf8'));
export const jectLanguage = { ...grammar, name: 'ject', displayName: 'Ject' };
export const themes = Object.freeze({ light: 'github-light', dark: 'github-dark' });

export async function createMarkdownRenderer() {
  const highlighter = await createHighlighter({ langs: [jectLanguage], themes: Object.values(themes) });
  const md = new MarkdownIt({
    html: false,
    highlight(code, language) {
      if (language.toLowerCase() !== 'ject') return '';
      return highlighter.codeToHtml(code, { lang: 'ject', themes, defaultColor: 'light' });
    },
  });
  return {
    render: text => md.render(text),
    dispose: () => highlighter.dispose(),
  };
}

export const themeCss = `
@media (prefers-color-scheme: dark) {
  .shiki, .shiki span {
    color: var(--shiki-dark) !important;
    background-color: var(--shiki-dark-bg) !important;
  }
}
`;

export function wrapDocument(body) {
  return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ject Markdown</title>
<style>
:root { color-scheme: light dark; }
body { margin: 2rem auto; max-width: 52rem; padding: 0 1rem; font: 1rem/1.6 system-ui, sans-serif; }
pre { overflow: auto; padding: 1rem; border: 1px solid GrayText; border-radius: .5rem; }
${themeCss}
</style><main>
${body}</main></html>
`;
}
