import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createMarkdownRenderer } from './index.mjs';

test('Ject fences get multiple token colors and a dark palette', async () => {
  const r = await createMarkdownRenderer();
  try {
    const html = r.render('# Heading\n\n```ject\n# hi\nlet name = "Ject"\nprint name\n```\n');
    assert.match(html, /<h1>Heading<\/h1>/);
    assert.match(html, /shiki shiki-themes github-light github-dark/);
    const colors = new Set(Array.from(html.matchAll(/<span style="color:(#[0-9a-f]{6});--shiki-dark:/gi), m => m[1]));
    assert.ok(colors.size >= 3, 'comments, keywords and strings must not all have the same color');
    assert.match(r.render('```JECT\nlet value = 2\n```'), /shiki/);
    assert.match(r.render('```other\n<x>\n```'), /&lt;x&gt;/);
    assert.doesNotMatch(r.render('<script>alert(1)</script>'), /<script>/);
    assert.doesNotMatch(r.render('```ject\nprint "<img src=x>"\n```'), /<img/);
  } finally { r.dispose(); }
});

test('CLI renders a standalone document and an embeddable fragment', () => {
  const run = (...args) => execFileSync(process.execPath, ['cli.mjs', 'sample.md', ...args], { encoding: 'utf8' });
  assert.match(run(), /<!doctype html>[\s\S]*prefers-color-scheme[\s\S]*shiki shiki-themes github-light github-dark/);
  assert.doesNotMatch(run('--fragment'), /<!doctype html>/);
});
