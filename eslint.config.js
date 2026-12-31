import configurationHash from './lib/index.js'

/**
 * ESLint Config
 *
 * @type {Array<import('eslint').Linter.Config>}
 */
export default [
  configurationHash.core,

  {
    files: [
      'tests/**/*.js',
    ],
    languageOptions: {
      globals: {
        describe: 'readonly',
        expect: 'readonly',
        test: 'readonly',
      },
    },
  },

  /*
   * The existing code is not written as the exported ruleset asks yet.
   * lib/index.js is left out, so that the exported ruleset is validated on it.
   */
  {
    ignores: [
      'lib/index.js',
    ],
    rules: {
      'capitalized-comments': [
        'off', // 'error'
      ],
      'max-lines': [
        'off', // 'error'
      ],
      'no-inline-comments': [
        'off', // 'error'
      ],
      'no-magic-numbers': [
        'off', // 'error'
      ],
      'no-undefined': [
        'off', // 'error'
      ],
      'no-warning-comments': [
        'off', // 'error'
      ],
      'one-var': [
        'off', // 'error'
      ],
      'sort-imports': [
        'off', // 'error'
      ],
      'sort-keys': [
        'off', // 'error'
      ],
    },
  },
]
