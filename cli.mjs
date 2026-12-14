#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { createMarkdownRenderer, wrapDocument } from './index.mjs';

const args = process.argv.slice(2);
if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
  console.log('Usage: ject-highlight <input.md> [--fragment]');
} else if (args.length < 1 || args[0].startsWith('-') || args.length > 2 || (args[1] && args[1] !== '--fragment')) {
  console.error('Usage: ject-highlight <input.md> [--fragment]');
  process.exitCode = 2;
} else {
  try {
    const source = await readFile(args[0], 'utf8');
    const renderer = await createMarkdownRenderer();
    try {
      const body = renderer.render(source);
      process.stdout.write(args[1] ? body : wrapDocument(body));
    } finally {
      renderer.dispose();
    }
  } catch (error) {
    console.error(`ject-highlight: ${error.message}`);
    process.exitCode = 1;
  }
}
