import { page, userEvent } from '@vitest/browser/context';
import { createRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button, ChartPanel, EditUnderline, Home, Input, Search, TextArea } from '../src';
import '../src/index.css';

let container: HTMLDivElement;
let root: Root;

function render(children: ReactNode) {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  flushSync(() => root.render(children));
}

afterEach(() => {
  root.unmount();
  container.remove();
});

describe('Input e TextArea', () => {
  it('associa rótulos e descrições e encaminha atributos e refs aos campos', async () => {
    const inputRef = createRef<HTMLInputElement>();
    const areaRef = createRef<HTMLTextAreaElement>();
    const onFocus = vi.fn();

    render(
      <form aria-label="Cadastro">
        <label htmlFor="title">Título</label>
        <p id="hint">Obrigatório para salvar</p>
        <Input
          id="title"
          name="title"
          required
          autoComplete="off"
          aria-describedby="hint"
          aria-invalid
          placeholder="Informe o título"
          className="custom-input"
          ref={inputRef}
          onFocus={onFocus}
        />
        <span id="notes-label">Notas</span>
        <TextArea
          id="notes"
          name="notes"
          aria-labelledby="notes-label"
          defaultValue="Rascunho"
          readOnly
          maxLength={40}
          ref={areaRef}
        />
        <Input aria-label="Campo indisponível" disabled />
        <TextArea aria-label="Notas indisponíveis" disabled />
        <TextArea aria-label="Justificativa" required />
      </form>,
    );

    const input = page.getByRole('textbox', { name: 'Título' });
    const area = page.getByRole('textbox', { name: 'Notas', exact: true });
    expect(input.element()).toBe(inputRef.current);
    expect(area.element()).toBe(areaRef.current);
    await expect.element(input).toHaveAccessibleDescription('Obrigatório para salvar');
    await expect.element(input).toHaveAttribute('aria-invalid', 'true');
    await expect.element(input).toHaveAttribute('name', 'title');
    await expect.element(input).toHaveAttribute('type', 'text');
    await expect.element(input).toHaveAttribute('autocomplete', 'off');
    await expect.element(input).toHaveAttribute('placeholder', 'Informe o título');
    await expect.element(input).toHaveClass('custom-input');
    await expect.element(input).toBeRequired();
    await expect.element(area).toHaveAttribute('rows', '3');
    await expect.element(area).toHaveAttribute('maxlength', '40');
    await expect.element(area).toHaveValue('Rascunho');
    await expect.element(area).toHaveAttribute('readonly');
    await expect.element(page.getByRole('textbox', { name: 'Campo indisponível' })).toBeDisabled();
    await expect.element(page.getByRole('textbox', { name: 'Notas indisponíveis' })).toBeDisabled();
    await expect.element(page.getByRole('textbox', { name: 'Justificativa' })).toBeRequired();
    await userEvent.tab();
    await expect.element(input).toHaveFocus();
    expect(onFocus).toHaveBeenCalledOnce();
    expect(getComputedStyle(input.element()).outlineColor).toBe('rgb(194, 15, 181)');
    areaRef.current?.focus();
    await expect.element(area).toHaveFocus();
    inputRef.current?.focus();
    await expect.element(input).toHaveFocus();

    const form = page.getByRole('form', { name: 'Cadastro' }).element() as HTMLFormElement;
    expect(new FormData(form).get('notes')).toBe('Rascunho');
  });

  it('mantém eventos e valores nos modos controlado e não controlado', async () => {
    const onInputChange = vi.fn();
    const onAreaChange = vi.fn();
    const onBlur = vi.fn();

    function Fields() {
      const [title, setTitle] = useState('Inicial');
      const [summary, setSummary] = useState('Resumo inicial');

      return (
        <>
          <Input aria-label="Título" value={title} onChange={(event) => {
            onInputChange(event.currentTarget.value);
            setTitle(event.currentTarget.value);
          }} />
          <TextArea aria-label="Resumo" rows={5} value={summary} onChange={(event) => {
            onAreaChange(event.currentTarget.value);
            setSummary(event.currentTarget.value);
          }} />
          <Input aria-label="Nome" defaultValue="Projeto" />
          <TextArea aria-label="Comentário" defaultValue="Texto inicial" onBlur={onBlur} />
          <Input aria-label="Número" type="number" value={7} readOnly />
        </>
      );
    }

    render(<Fields />);

    const title = page.getByRole('textbox', { name: 'Título' });
    const summary = page.getByRole('textbox', { name: 'Resumo' });
    const name = page.getByRole('textbox', { name: 'Nome' });
    const comment = page.getByRole('textbox', { name: 'Comentário' });
    await expect.element(name).toHaveValue('Projeto');
    await expect.element(comment).toHaveValue('Texto inicial');
    await title.fill('Novo título');
    await summary.fill('Novo resumo');
    await name.fill('Novo nome');
    await comment.fill('Novo comentário');
    await userEvent.tab();
    await expect.element(title).toHaveValue('Novo título');
    await expect.element(summary).toHaveValue('Novo resumo');
    await expect.element(summary).toHaveAttribute('rows', '5');
    await expect.element(name).toHaveValue('Novo nome');
    await expect.element(comment).toHaveValue('Novo comentário');
    await expect.element(page.getByRole('spinbutton', { name: 'Número' })).toHaveValue(7);
    expect(onInputChange).toHaveBeenLastCalledWith('Novo título');
    expect(onAreaChange).toHaveBeenLastCalledWith('Novo resumo');
    expect(onBlur).toHaveBeenCalledOnce();
  });
});

describe('Button', () => {
  it('preserva dimensões, tipo padrão e callback sem argumentos e aceita um ícone acessível', async () => {
    const ref = createRef<HTMLButtonElement>();
    const clicked = vi.fn();
    const legacyClick = () => clicked();
    const onSubmit = vi.fn();

    render(
      <form onSubmit={onSubmit}>
        <Button
          ref={ref}
          variant="action"
          aria-label="Pesquisar"
          aria-expanded={false}
          data-action="search"
          width={48}
          height="32px"
          className="custom-button"
          style={{ marginTop: 4 }}
          onClick={legacyClick}
        >
          <Search aria-hidden="true" width={18} height={18} />
        </Button>
      </form>,
    );

    const button = page.getByRole('button', { name: 'Pesquisar' });
    expect(button.element()).toBe(ref.current);
    expect(button.element().querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    await expect.element(button).toHaveAttribute('type', 'button');
    await expect.element(button).toHaveAttribute('aria-expanded', 'false');
    await expect.element(button).toHaveAttribute('data-action', 'search');
    await expect.element(button).toHaveClass('custom-button');
    await expect.element(button).toHaveStyle({ width: '48px', height: '32px', marginTop: '4px' });
    await userEvent.tab();
    await expect.element(button).toHaveFocus();
    expect(getComputedStyle(button.element()).boxShadow).not.toBe('none');
    await userEvent.keyboard('{Enter}');
    expect(clicked).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('respeita associação a formulário, evento nativo e estado disabled', async () => {
    const onSubmit = vi.fn();
    const onClick = vi.fn();
    const onDisabledClick = vi.fn();

    render(
      <>
        <form id="project" onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }} />
        <Button
          form="project"
          name="action"
          value="save"
          type="submit"
          onClick={(event) => onClick(event.currentTarget.value)}
        >
          Salvar
        </Button>
        <Button disabled onClick={onDisabledClick}>Indisponível</Button>
      </>,
    );

    const save = page.getByRole('button', { name: 'Salvar' });
    const disabled = page.getByRole('button', { name: 'Indisponível' });
    await save.click();
    expect(onClick).toHaveBeenCalledWith('save');
    expect(onSubmit).toHaveBeenCalledOnce();
    await expect.element(disabled).toBeDisabled();
    (disabled.element() as HTMLButtonElement).click();
    expect(onDisabledClick).not.toHaveBeenCalled();
  });

  it.each([
    ['primary', 'rgb(194, 15, 181)'],
    ['secondary', 'rgba(0, 0, 0, 0)'],
    ['tag', 'rgb(242, 244, 247)'],
    ['action', 'rgb(243, 244, 246)'],
  ] as const)('mantém o fundo e o foco da variante %s', async (variant, backgroundColor) => {
    render(<Button variant={variant}>Ação</Button>);

    const button = page.getByRole('button', { name: 'Ação' });
    await expect.element(button).toHaveStyle({ backgroundColor });
    await userEvent.tab();
    await expect.element(button).toHaveFocus();
    await expect.poll(() => getComputedStyle(button.element()).boxShadow).not.toBe('none');
  });
});

describe('Ícones', () => {
  it.each([
    ['Início', Home, '0 0 24 24'],
    ['Resultados', ChartPanel, '0 0 24 24'],
    ['Editar estrutura', EditUnderline, '0 0 16 16'],
  ] as const)('renderiza %s com o viewBox original e props de SVG', async (label, Icon, viewBox) => {
    render(
      <Icon width={32} height={28} role="img" aria-label={label} color="#123456" />,
    );

    const icon = page.getByRole('img', { name: label });
    await expect.element(icon).toHaveAttribute('viewBox', viewBox);
    await expect.element(icon).toHaveAttribute('width', '32');
    await expect.element(icon).toHaveAttribute('height', '28');
    const path = icon.element().querySelector('path');
    expect(path?.getAttribute('stroke')).toBe('currentColor');
    expect(path && getComputedStyle(path).stroke).toBe('rgb(18, 52, 86)');
  });
});
