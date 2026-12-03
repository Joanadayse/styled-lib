import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ChartPanel, EditUnderline, Home, Input, TextArea } from '@joana23a/styled-lib';
import type { ButtonProps, IconType, InputProps, TextAreaProps } from '@joana23a/styled-lib';

const title: InputProps = { id: 'title', name: 'title', defaultValue: 'Projeto', required: true };
const notes: TextAreaProps = { rows: 5, readOnly: true };
const button: ButtonProps = { children: 'Salvar', type: 'submit', form: 'project' };
const Icon: IconType = EditUnderline;

const form = (
  <form id="project">
    <Input {...title} ref={React.createRef<HTMLInputElement>()} aria-describedby="hint" />
    <Input value={3} onChange={(event) => event.currentTarget.valueAsNumber} />
    <TextArea {...notes} value="Texto" onChange={(event) => event.currentTarget.rows} />
    <Button {...button} ref={React.createRef<HTMLButtonElement>()} onClick={(event) => event.currentTarget.form}>
      <Icon aria-hidden="true" width={16} />
      Salvar
    </Button>
    <Button onClick={() => {}}>Callback anterior</Button>
    <Home role="img" aria-label="Início" width={24} />
    <ChartPanel aria-hidden="true" width={24} />
  </form>
);

createRoot(document.getElementById('root')!).render(form);

// @ts-expect-error TextArea must expose a textarea ref.
export const wrongRef = <TextArea ref={React.createRef<HTMLInputElement>()} />;
// @ts-expect-error A native button does not accept href.
export const wrongButton = <Button href="/">Salvar</Button>;
// @ts-expect-error SVG width does not accept a boolean.
export const wrongIcon = <Icon width={true} />;
