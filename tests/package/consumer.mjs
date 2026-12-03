import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as esm from '@joana23a/styled-lib';

const require = createRequire(import.meta.url);
const cjs = require('@joana23a/styled-lib');
const packageDirectory = new URL('./node_modules/@joana23a/styled-lib/', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('package.json', packageDirectory)));
const { import: esmEntry, require: cjsEntry } = pkg.exports['.'];

for (const path of [pkg.main, pkg.module, pkg.types, ...Object.values(esmEntry), ...Object.values(cjsEntry)]) {
  assert.ok(existsSync(new URL(path, packageDirectory)), path);
}
assert.deepEqual(readdirSync(new URL('dist/', packageDirectory)).sort(), [
  'index.d.cts', 'index.d.ts', 'styled-kit.cjs', 'styled-kit.cjs.map', 'styled-kit.es.js', 'styled-kit.es.js.map',
]);
for (const path of [esmEntry.types, cjsEntry.types]) {
  const declarations = readFileSync(new URL(path, packageDirectory), 'utf8');
  assert.doesNotMatch(declarations, /\.svg\?react|declare module|<reference/);
}

const exports = Object.keys(esm).sort();
assert.deepEqual(exports, Object.keys(cjs).sort());
assert.deepEqual(exports, [
  'Alert', 'AlertDown', 'AlertModal', 'ArrowLeft', 'AwardIcon', 'Button', 'CalendarIcon', 'ChartPanel',
  'CheckAlert', 'CheckCircle', 'ChevronDown', 'ChevronLeft', 'ChevronRight', 'ChevronUp', 'Codepen',
  'Config', 'CustomSelect', 'Download', 'Edit', 'EditUnderline', 'ErrorAlert', 'Eye', 'FileText', 'Filter',
  'Graphic', 'History', 'Home', 'IconX', 'ImportProduct', 'Input', 'List', 'Logout', 'Maximize', 'Message',
  'Monitor', 'MoreVertical', 'NewProduct', 'Plus', 'Projetor', 'Rate', 'Remove', 'ReviewAlert',
  'Search', 'Shopping', 'TextArea', 'Tomada', 'Trash', 'TrashAlert', 'TrendingUp', 'Truck',
  'UserStar', 'WebCam', 'Wifi',
].sort());

for (const lib of [esm, cjs]) {
  const markup = renderToStaticMarkup(createElement('form', null,
    createElement(lib.Input, { id: 'title', name: 'title', defaultValue: 'Projeto' }),
    createElement(lib.TextArea, { 'aria-label': 'Notas', disabled: true }),
    createElement(lib.Button, { 'aria-label': 'Editar' },
      createElement(lib.EditUnderline, { 'aria-hidden': true, width: 16, color: '#738196' })),
    createElement(lib.CustomSelect, { value: null, options: [], onChange() {} }),
    createElement(lib.AlertModal, { title: 'Alerta' }),
  ));
  assert.match(markup, /<input[^>]+id="title"/);
  assert.match(markup, /<textarea[^>]+aria-label="Notas"/);
  assert.match(markup, /<button[^>]+type="button"[^>]*><svg[^>]+viewBox="0 0 16 16"/);
  assert.match(markup, /stroke="currentColor"/);
  assert.match(markup, /<h2[^>]*>Alerta<\/h2>/);
}

console.log(`Pacote ${pkg.version}: ${exports.length} exportações, caminhos e SSR validados em ESM e CommonJS.`);
