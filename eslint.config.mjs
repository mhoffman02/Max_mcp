/**
 * @file ESLint flat config: Solid Code 2.0 rules (decision 2T) for TypeScript.
 * Legacy repo: grandfather existing hits with `npx eslint --suppress-rule <rule> "src/**\/*.ts"`
 * (eslint-suppressions.json), then only `npx eslint --prune-suppressions`. Never hand-edit it looser.
 */
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import promise from 'eslint-plugin-promise';

const UTC_DAY_KEY = {
  selector: "CallExpression[callee.property.name=/^(slice|substring|split)$/][callee.object.callee.property.name='toISOString']",
  message: 'UTC day shift: use a local year/month/day date (new Date(y, m - 1, d + delta)).'
};
const UNBOUNDED_LOOP = {
  selector: "WhileStatement[test.raw='true'], DoWhileStatement[test.raw='true'], ForStatement[test=null]",
  message: 'Unbounded loop: give it a counter cap or a time budget.'
};
const NODE_SAFETY = [
  { selector: "CallExpression[callee.name=/^(exec|execSync)$/], CallExpression[callee.property.name=/^(exec|execSync)$/][callee.object.name=/^(child_process|cp)$/]", message: 'Shell string: use execFile/execFileSync/spawn with an argv array (no shell).' },
  { selector: "CallExpression[callee.name='fetch'][arguments.length<2]", message: 'fetch needs an options object with signal: AbortSignal.timeout(ms).' },
  { selector: "CallExpression[callee.name=/^(execFileSync|spawnSync)$/][arguments.length<3]", message: 'Child process needs an options object with timeout: ms.' }
];

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '.claude/**', 'coverage/**', '**/*.js'] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname }
    },
    plugins: { promise },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true, allowTypedFunctionExpressions: true }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'prefer-const': 'error',
      'no-var': 'error',
      'no-param-reassign': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-throw-literal': 'error',
      'no-restricted-syntax': ['error', UTC_DAY_KEY, UNBOUNDED_LOOP, ...NODE_SAFETY],
      'no-restricted-properties': ['error', { property: 'substr', message: 'Deprecated: use slice().' }],
      'no-implicit-coercion': ['error', { boolean: false }],
      complexity: ['error', 15],
      'max-params': ['error', 4],
      'promise/catch-or-return': 'error',
      'promise/no-return-wrap': 'error',
      'promise/param-names': 'error'
    }
  }
);
