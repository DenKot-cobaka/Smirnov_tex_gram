import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname } from 'node:path';

const output = 'dist';
const publicFiles = [
  'index.html', 'editorial.css', 'editorial-scenes.js', 'prototype.js',
  'exam/index.html', 'exam/app.js', 'exam/demo.js', 'exam/style.css',
  'fonts', 'illustrashion/activities', 'illustrashion/editorial-layers', 'illustrashion/inspection',
  'illustrashion/editorial-full-bleed/png/apartment.png', 'illustrashion/editorial-full-bleed/png/robotics.png',
];

await rm(output, { recursive: true, force: true });
for (const path of publicFiles) {
  const target = `${output}/${path}`;
  await mkdir(dirname(target), { recursive: true });
  await cp(path, target, {
    recursive: true,
    filter: source => !source.split('/').pop().startsWith('.'),
  });
}
