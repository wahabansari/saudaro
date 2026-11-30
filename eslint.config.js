import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: [
      '**/dist/**',
      '**/coverage/**',
      '**/node_modules/**',
      '**/migrations/**',
      'apps/frontend/web/{reference,src/icons,src/styles,.next}/**',
      'apps/frontend/web/tailwind.config.ts',
      'apps/frontend/web/next-env.d.ts',
    ] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      'no-console': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    // CLI scripts legitimately print to stdout.
    files: ['scripts/**', '**/scripts/**'],
    rules: { 'no-console': 'off' },
  },
);
