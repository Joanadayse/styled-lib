import lib = require('@joana23a/styled-lib');
import React = require('react');

export const input = React.createElement(lib.Input, { ref: React.createRef<HTMLInputElement>(), defaultValue: 'Projeto' });
export const textarea = React.createElement(lib.TextArea, { rows: 4, 'aria-label': 'Notas' });
export const button = React.createElement(lib.Button, { children: 'Salvar', onClick: () => {} });
export const icon = React.createElement(lib.ChartPanel, { width: 24, 'aria-hidden': true });
// @ts-expect-error CommonJS must expose the same concrete input ref type.
export const wrongRef: lib.InputProps = { ref: React.createRef<HTMLTextAreaElement>() };
