import { cp, mkdir } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
for (const path of ['index.html', 'editorial.css', 'editorial-scenes.js', 'prototype.js', 'fonts', 'illustrashion', 'exam']) {
  await cp(path, `dist/${path}`, { recursive: true, filter: source => !source.split('/').pop().startsWith('.') });
}
