import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

// Lints the site source listed in the "lint" script. Folders of the previous site version are ignored.
export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'dist-server/**',
      'node_modules/**',
      '.research/**',
      'src/site/**',
      'src/pages/**',
      'src/helpers/**',
      'src/context/**',
    ],
  },
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
);
