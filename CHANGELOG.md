# Changelog

## 1.1.0

- O pacote oferece ESM e CommonJS com entradas TypeScript correspondentes. As declarações dos ícones são autossuficientes para consumidores React e o `prepack` gera o build antes de empacotar.
- `Input`, `TextArea` e `Button` encaminham referências, atributos e eventos nativos. Os campos aceitam uso controlado e não controlado. Campos e botões de ação ganharam foco visível.
- O catálogo inclui `Home`, `ChartPanel` e `EditUnderline`, a partir dos SVGs originais documentados no README.
- Foram corrigidas tipagens em stories, imports e declarações redundantes. Os testes cobrem os controles no navegador e a instalação do tarball com TypeScript estrito em um consumidor isolado.
- A API contém as exportações da 1.0.25 e da 1.0.26. Os estilos padrão, as variantes e a geometria dos ícones anteriores foram preservados. Atributos HTML antes ignorados agora têm efeito nativo.
- Os estilos utilitários dependem da configuração Tailwind da aplicação. A Calculadora precisa usar `width` e `height` no ícone `Plus` ao passar a usar as declarações reais. Tag/Badge, Toast, Tooltip, Modal acessível e Menu de ações seguem no backlog.
