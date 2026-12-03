import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import dts from 'vite-plugin-dts';
import { copyFile } from 'node:fs/promises';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: '**/*.svg?react',
      svgrOptions: {
        exportType: 'default',
        icon: true,
        replaceAttrValues: {
          '#45556C': 'currentColor',
          '#738196': 'currentColor',
          '#C20FB5': 'currentColor',
          '#000000': 'currentColor',
        },
      },
    }),
    {
      ...dts({
        tsconfigPath: './tsconfig.build.json',
        rollupTypes: true,
        async afterBuild(emittedFiles) {
          // Each module format needs its own declaration entry under NodeNext.
          const [declarationPath] = emittedFiles.keys();
          await copyFile(declarationPath, path.join(path.dirname(declarationPath), 'index.d.cts'));
        },
      }),
      apply: (config, { command }) => command === 'build' && Boolean(config.build?.lib),
    },
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: (format) => format === 'es' ? 'styled-kit.es.js' : 'styled-kit.cjs',
    },
    rollupOptions: {
      external: /^(react|react-dom)(\/|$)/,
    },
    outDir: 'dist',
    copyPublicDir: false,
    sourcemap: true,
  },
});
