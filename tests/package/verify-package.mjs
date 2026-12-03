import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const tarball = process.argv[2];
assert.ok(tarball, 'Uso: npm run test:package -- "<arquivo.tgz>"');
const archive = realpathSync(resolve(tarball));
const npm = process.env.npm_execpath;
assert.ok(npm, 'Execute pela tarefa npm run test:package.');

const { packages } = JSON.parse(readFileSync(new URL('../../package-lock.json', import.meta.url)));
const versions = ['react', 'react-dom', 'react-router-dom', 'typescript', '@types/react',
  '@types/react-dom', 'vite', 'tailwindcss'].map((name) => `${name}@${packages[`node_modules/${name}`].version}`);

const temporaryRoot = realpathSync(tmpdir());
const consumer = realpathSync(mkdtempSync(join(temporaryRoot, 'styled-lib-package-')));
assert.equal(dirname(consumer), temporaryRoot);

function run(...args) {
  execFileSync(process.execPath, args, { cwd: consumer, stdio: 'inherit' });
}

try {
  for (const file of ['consumer.mjs', 'consumer.tsx', 'consumer.cts']) {
    copyFileSync(new URL(file, import.meta.url), join(consumer, file));
  }
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  writeFileSync(join(consumer, 'index.html'), '<!doctype html>\n<div id="root"></div>\n<script type="module" src="/consumer.tsx"></script>\n');
  writeFileSync(join(consumer, 'input.css'), '@tailwind utilities;\n');

  run(npm, 'install', '--no-audit', '--no-fund', archive, ...versions);
  run('consumer.mjs');
  const tsc = 'node_modules/typescript/bin/tsc';
  const compilerFlags = ['--noEmit', '--strict', '--target', 'es2022', '--jsx', 'react-jsx'];
  run(tsc, ...compilerFlags, '--module', 'nodenext', 'consumer.tsx', 'consumer.cts');
  run(tsc, ...compilerFlags, '--module', 'esnext', '--moduleResolution', 'bundler', 'consumer.tsx');
  run('node_modules/vite/bin/vite.js', 'build');
  run('node_modules/tailwindcss/lib/cli.js', '-i', 'input.css', '-o', 'consumer.css',
    '--content', './node_modules/@joana23a/styled-lib/dist/*.js');
  const css = readFileSync(join(consumer, 'consumer.css'), 'utf8');
  assert.match(css, /width: 499\.5px/);
  assert.match(css, /outline-color: #c20fb5/i);
  console.log('TypeScript estrito, Vite e classes Tailwind validados.');
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
