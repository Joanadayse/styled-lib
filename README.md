# 🪶 @joana23a/styled-lib

Biblioteca de componentes estilizados criada para padronizar e acelerar o desenvolvimento de interfaces em aplicações React.  
Atualmente, a lib inclui **botões**, **inputs**, **ícones** e outros componentes reutilizáveis, sendo atualizada continuamente conforme as necessidades dos projetos.

---

## 🚀 Instalação

```bash
npm install @joana23a/styled-lib
# ou
yarn add @joana23a/styled-lib
```

⚠️ Certifique-se de ter o React, React DOM e React Router DOM instalados no projeto, pois são dependências peer:
```
npm install react react-dom react-router-dom

```

## 🧩 Componentes disponíveis
| Componente | Descrição                                                   |
| ---------- | ----------------------------------------------------------- |
| `Button`   | Botão estilizado com variações (primário, secundário, etc.) |
| `Input`    | Campo de entrada com estilos consistentes                   |
| `TextArea` | Campo de texto multilinha, com três linhas por padrão       |
| `CustomSelect` | Seletor personalizado                                   |
| `AlertModal` | Composição de alerta com título, mensagem e botões         |
| Ícones     | Componentes SVG com exportações nomeadas                    |

`Input` e `TextArea` repassam atributos, eventos e `ref` aos elementos nativos. Use `value` com `onChange` para campos controlados e `defaultValue` para campos não controlados. Associe um `label` ao `id` do campo e use `aria-describedby` para instruções e mensagens. `Button` também repassa atributos, eventos e `ref`. O tipo padrão é `button`, e `style` pode sobrescrever dimensões passadas por `width` e `height`. Para um botão com apenas um ícone, passe um nome acessível ao botão e marque o ícone como decorativo.

## 🪄 Exemplo de uso

```tsx
import { useRef, useState } from 'react';
import { Button, EditUnderline, Input, TextArea } from '@joana23a/styled-lib';

export function FormularioProjeto({ onSave }: { onSave: (data: FormData) => void }) {
  const [name, setName] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  return (
    <form className="flex flex-col gap-4" onSubmit={(event) => {
      event.preventDefault();
      onSave(new FormData(event.currentTarget));
    }}>
      <label htmlFor="project-name">Nome do projeto</label>
      <Input
        id="project-name"
        name="project"
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
        ref={nameRef}
        aria-describedby="project-hint"
        required
      />
      <p id="project-hint">Use o nome que aparecerá no relatório.</p>
      <label htmlFor="project-notes">Observações</label>
      <TextArea id="project-notes" name="notes" rows={4} defaultValue="" maxLength={500} />
      <Button variant="action" aria-label="Editar nome" onClick={() => nameRef.current?.focus()}>
        <EditUnderline width={16} height={16} aria-hidden="true" />
      </Button>
      <Button type="submit" disabled={!name.trim()}>Salvar</Button>
    </form>
  );
}
```

## Ícones

Os SVGs ficam em `src/components/Icon/icons`. O SVGR os converte em componentes React, exportados por nome na raiz do pacote e tipados como `IconType`. O catálogo de exportações fica em `src/components/Icon/index.ts`. Os SVGs `accessibility.svg`, `clock.svg` e `Icon-ArrowRight.svg` existem no diretório e estão fora da API pública.

A 1.1.0 traz três ícones genéricos da Calculadora de TRL, com os SVGs copiados byte a byte. No React, `width` e `height` sobrescrevem o tamanho padrão de `1em`. O traço usa `currentColor` e pode herdar a cor ou receber a prop `color`. Ícones decorativos aceitam `aria-hidden`. Para um ícone com significado próprio, use `role="img"` e um nome acessível.

| Exportação | Arquivo original na Calculadora | Referência |
| --- | --- | --- |
| `Home` | `public/sidebar/icon-home.svg` | Início, nó `I17925:1957;17024:1984;17008:1944` do [menu lateral](https://www.figma.com/design/Z7uDUihz8ZrbJVUMnVZCTo/Calculadora-TRL?node-id=17925-1957). |
| `ChartPanel` | `public/sidebar/icon-graphic.svg` | Resultado, nó `I17925:1957;17024:2041;17008:1944` do [menu lateral](https://www.figma.com/design/Z7uDUihz8ZrbJVUMnVZCTo/Calculadora-TRL?node-id=17925-1957). |
| `EditUnderline` | `public/actions/edit-estrutura.svg` | Ícone de 16 px, nó `I17943:2137;17008:1553` de [Editar estrutura](https://www.figma.com/design/Z7uDUihz8ZrbJVUMnVZCTo/Calculadora-TRL?node-id=17943-2137). |

| Outros SVGs consultados | Situação |
| --- | --- |
| `actions/edit.svg`, `actions/more-vertical.svg`, `modais/x.svg` | Ações já cobertas por `Edit`, `MoreVertical` e `IconX`. As exportações existentes foram preservadas. |
| `modais/exportar.svg` | Variante de 16 px da ação de download. `Download` já cobre a ação e a variante fica pendente de referência aprovada para reutilização. |
| `avaliacao/info.svg`, `avaliacao/info-consolidado.svg` | Recortes de frames que incluem camadas da tela. Um ícone compartilhado exige o SVG isolado do glifo. |
| `notificacoes/check.svg`, `notificacoes/error.svg` | Assets de feedback com moldura e traço branco da notificação. |
| `modais/descartar.svg`, `modais/substituir.svg`, `modais/excluir-etapa.svg`, `questionnaires/verification.svg` | Ilustrações dos fluxos da Calculadora. |

## Oportunidades de reutilização

| Componente | Escopo para uma próxima entrega |
| --- | --- |
| Tag/Badge | Exibir classificação ou status com texto legível e significado independente da cor. A variante `tag` de `Button` serve a ações interativas. |
| Toast | Compartilhar os avisos de operação da Calculadora, com região viva, fechamento e política de duração. |
| Tooltip | Compartilhar os resumos de avaliação, com abertura por foco e ponteiro, associação ao gatilho e fechamento com Escape. |
| Modal acessível | Criar uma base com nome acessível, foco inicial, contenção e restauração de foco e fechamento por teclado. Avaliar separadamente a migração de `AlertModal`. |
| Menu de ações | Compartilhar os gatilhos e ações de edição, comentário e exclusão, com estado expandido, navegação por teclado e devolução de foco ao gatilho. |

## 🧑‍💻 Desenvolvimento local

Se quiser contribuir ou testar localmente:
```
git clone https://github.com/joana23a/styled-lib.git
cd styled-lib
npm install
npm run dev
```

Para visualizar os componentes no Storybook:
```
npm run storybook
```

## Testes e empacotamento

```bash
npx playwright install chromium
npm run lint
npx tsc -b
npm test
npm run build-storybook
npm pack --pack-destination "<diretório externo existente>"
npm run test:package -- "<caminho absoluto do tarball>"
```

`npm pack` executa o build via `prepack`. O pacote oferece ESM (`dist/styled-kit.es.js`), CommonJS (`dist/styled-kit.cjs`) e declarações TypeScript para cada formato. As classes utilitárias continuam compiladas pelo Tailwind da aplicação. No Tailwind 3, inclua `./node_modules/@joana23a/styled-lib/dist/*.js` no `content`.

### Teste local na Calculadora de TRL

Em uma cópia de teste da Calculadora, instale as dependências do lockfile, aplique o tarball e retire da compilação a declaração temporária `src/types/joana23a__styled-lib.d.ts` para que o TypeScript confira a API real.

```bash
npm ci
npm install --no-save "<caminho absoluto do tarball>"
```

Em `src/components/AdicionaCardButton/index.tsx`, substitua `<Plus size={16} />` por `<Plus width={16} height={16} aria-hidden="true" />`. As dimensões do ícone são atributos de SVG, e o nome acessível já está no botão.

```bash
npm run build
npm run dev
```

Valide os rótulos, as descrições de erro, o foco por teclado, os botões com ícone e os estados desabilitados nos formulários e modais. O `content` atual da Calculadora já inclui os arquivos JavaScript distribuídos pela biblioteca.
