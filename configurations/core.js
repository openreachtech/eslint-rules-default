import js from '@eslint/js'

export default {
  rules: {
    ...js.configs
      .all
      .rules,

    'accessor-pairs': [
      'error',
      {
        setWithoutGet: true,
        getWithoutSet: false,
        enforceForClassMembers: true,
        enforceForTSTypes: false,
      },
    ],
    'array-callback-return': [
      'error',
      {
        allowImplicit: false,
        checkForEach: false,
        allowVoid: false,
      },
    ],
    'arrow-body-style': [
      'error',
      'as-needed',
      {
        requireReturnForObjectLiteral: false,
      },
    ],
    'block-scoped-var': [
      'error',
    ],
    camelcase: [
      'error',
      {
        properties: 'always',
        ignoreDestructuring: false,
        ignoreImports: false,
        ignoreGlobals: false,
        allow: [],
      },
    ],
    'capitalized-comments': [
      'error',
      'always',
      {
        ignoreInlineComments: false,
        ignoreConsecutiveComments: false,
        ignorePattern: '',

        /*
         * NOTE: Commented out because these set the options per comment type,
         * in place of the three above, and the schema rejects a mix of the two forms.
         */
        // line: {
        //   ignoreInlineComments: false,
        //   ignoreConsecutiveComments: false,
        //   ignorePattern: '',
        // },
        // block: {
        //   ignoreInlineComments: false,
        //   ignoreConsecutiveComments: false,
        //   ignorePattern: '',
        // },
      },
    ],
    'class-methods-use-this': [
      'error',
      {
        enforceForClassFields: true,
        exceptMethods: [],
        ignoreOverrideMethods: false,

        /*
         * NOTE: Commented out because it has no default and applies to TypeScript only.
         * The value is 'all' or 'public-fields'.
         */
        // ignoreClassesWithImplements: 'all',
      },
    ],
    complexity: [
      'error',
      {
        max: 20,

        /*
         * NOTE: Commented out because `maximum` is a legacy alias of `max`,
         * and it takes precedence over `max` where both are given.
         */
        // maximum: 20,
        variant: 'classic',
      },
    ],
    'consistent-return': [
      'error',
      {
        treatUndefinedAsUnspecified: false,
      },
    ],
    'consistent-this': [
      'error',
      'that',
    ],
    'constructor-super': [
      'error',
    ],
    curly: [
      'error',
      'all',
    ],
    'default-case': [
      'error',
      {
        /*
         * NOTE: An empty string keeps the built-in pattern /^no default$/iu,
         * whose case-insensitive flag a string given here cannot express.
         */
        commentPattern: '',
      },
    ],
    'default-case-last': [
      'error',
    ],
    'default-param-last': [
      'error',
    ],
    'dot-notation': [
      'error',
      {
        allowKeywords: true,
        allowPattern: '',
      },
    ],
    eqeqeq: [
      'error',
      'always',
      {
        null: 'always',
      },
    ],
    'for-direction': [
      'error',
    ],
    'func-name-matching': [
      'error',
      'always',
      {
        considerPropertyDescriptor: false,
        includeCommonJSModuleExports: false,
      },
    ],
    'func-names': [
      'error',
      'always',
      {
        /*
         * NOTE: Commented out because generators follow the string above unless this is given.
         */
        // generators: 'always',
      },
    ],
    'func-style': [
      'error',
      'expression',
      {
        allowArrowFunctions: false,
        allowTypeAnnotation: false,
        overrides: {
          /*
           * NOTE: Commented out because named exports follow the string above unless this is given.
           * The value is 'declaration', 'expression' or 'ignore'.
           */
          // namedExports: 'expression',
        },
      },
    ],
    'getter-return': [
      'error',
      {
        allowImplicit: false,
      },
    ],
    'grouped-accessor-pairs': [
      'error',
      'anyOrder',
      {
        enforceForTSTypes: false,
      },
    ],
    'guard-for-in': [
      'error',
    ],
    'id-denylist': [
      'error',

      /*
       * NOTE: There are 0 or more rest parameters in the array
       * string
       */
    ],
    'id-length': [
      'error',
      {
        min: 2,
        max: Infinity,
        properties: 'always',
        exceptions: [],
        exceptionPatterns: [],
      },
    ],
    'id-match': [
      'error',
      '^.+$',
      {
        properties: false,
        classFields: false,
        onlyDeclarations: false,
        ignoreDestructuring: false,
      },
    ],
    'init-declarations': [
      'error',
      'always',

      /*
       * NOTE: Commented out because the schema accepts this object only after 'never'.
       */
      // {
      //   ignoreForLoopInit: false,
      // },
    ],
    'jsx-quotes': [
      'error',
      'prefer-double',
    ],
    'logical-assignment-operators': [
      'error',
      'always',
      {
        enforceForIfStatements: false,
      },
    ],
    'max-classes-per-file': [
      'error',
      {
        max: 1,
        ignoreExpressions: false,
      },
    ],
    'max-depth': [
      'error',
      {
        max: 4,

        /*
         * NOTE: Commented out because `maximum` is a legacy alias of `max`,
         * and it takes precedence over `max` where both are given.
         */
        // maximum: 4,
      },
    ],
    'max-lines': [
      'error',
      {
        max: 300,
        skipBlankLines: false,
        skipComments: false,
      },
    ],
    'max-lines-per-function': [
      'error',
      {
        max: 50,
        skipBlankLines: false,
        skipComments: false,
        IIFEs: false,
      },
    ],
    'max-nested-callbacks': [
      'error',
      {
        max: 10,

        /*
         * NOTE: Commented out because `maximum` is a legacy alias of `max`,
         * and it takes precedence over `max` where both are given.
         */
        // maximum: 10,
        checkConstructorCallCallbacks: false,
      },
    ],
    'max-params': [
      'error',
      {
        max: 3,

        /*
         * NOTE: Commented out because `maximum` is a legacy alias of `max`,
         * and it takes precedence over `max` where both are given.
         */
        // maximum: 3,
        countThis: 'except-void',

        /*
         * NOTE: Commented out because it is the legacy form of `countThis`,
         * and the schema rejects the two together.
         * `false` means 'except-void', and `true` means 'always'.
         */
        // countVoidThis: false,
      },
    ],
    'max-statements': [
      'error',
      {
        max: 10,

        /*
         * NOTE: Commented out because `maximum` is a legacy alias of `max`,
         * and it takes precedence over `max` where both are given.
         */
        // maximum: 10,
      },
      {
        ignoreTopLevelFunctions: false,
      },
    ],
    'new-cap': [
      'error',
      {
        newIsCap: true,
        capIsNew: true,
        newIsCapExceptions: [],
        newIsCapExceptionPattern: '',
        capIsNewExceptions: [],
        capIsNewExceptionPattern: '',
        properties: true,
      },
    ],
    'no-alert': [
      'error',
    ],
    'no-array-constructor': [
      'error',
    ],
    'no-async-promise-executor': [
      'error',
    ],
    'no-await-in-loop': [
      'error',
    ],
    'no-bitwise': [
      'error',
      {
        allow: [],
        int32Hint: false,
      },
    ],
    'no-caller': [
      'error',
    ],
    'no-case-declarations': [
      'error',
    ],
    'no-class-assign': [
      'error',
    ],
    'no-compare-neg-zero': [
      'error',
    ],
    'no-cond-assign': [
      'error',
      'except-parens',
    ],
    'no-console': [
      'error',
      {
        allow: undefined, // When disable `allow` field, give undefined instead of empty array
        // [
        //   'assert',
        //   'clear',
        //   'Console',
        //   'count',
        //   'countReset',
        //   'debug',
        //   'dir',
        //   'dirxml',
        //   'error',
        //   'group',
        //   'groupCollapsed',
        //   'groupEnd',
        //   'info',
        //   'log',
        //   'table',
        //   'time',
        //   'timeEnd',
        //   'timeLog',
        //   'trace',
        //   'warn',
        // ],
      },
    ],
    'no-const-assign': [
      'error',
    ],
    'no-constant-binary-expression': [
      'error',
      {
        checkRelationalComparisons: false,
      },
    ],
    'no-constant-condition': [
      'error',
      {
        checkLoops: 'allExceptWhileTrue',
      },
    ],
    'no-constructor-return': [
      'error',
    ],
    'no-continue': [
      'error',
    ],
    'no-control-regex': [
      'error',
    ],
    'no-debugger': [
      'error',
    ],
    'no-delete-var': [
      'error',
    ],
    'no-div-regex': [
      'error',
    ],
    'no-dupe-args': [
      'error',
    ],
    'no-dupe-class-members': [
      'error',
    ],
    'no-dupe-else-if': [
      'error',
    ],
    'no-dupe-keys': [
      'error',
    ],
    'no-duplicate-case': [
      'error',
    ],
    'no-duplicate-imports': [
      'error',
      {
        includeExports: false,
        allowSeparateTypeImports: false,
      },
    ],
    'no-else-return': [
      'error',
      {
        allowElseIf: true,
      },
    ],
    'no-empty': [
      'error',
      {
        allowEmptyCatch: false,
      },
    ],
    'no-empty-character-class': [
      'error',
    ],
    'no-empty-function': [
      'error',
      {
        allow: [],
      },
    ],
    'no-empty-pattern': [
      'error',
      {
        allowObjectPatternsAsParameters: false,
      },
    ],
    'no-eq-null': [
      'error',
    ],
    'no-eval': [
      'error',
      {
        allowIndirect: false,
      },
    ],
    'no-ex-assign': [
      'error',
    ],
    'no-extend-native': [
      'error',
      {
        exceptions: [],
      },
    ],
    'no-extra-bind': [
      'error',
    ],
    'no-extra-boolean-cast': [
      'error',
      {
        enforceForLogicalOperands: false,

        /*
         * NOTE: Commented out because it replaces the deprecated option above,
         * and the schema rejects the two together.
         */
        // enforceForInnerExpressions: false,
      },
    ],
    'no-extra-label': [
      'error',
    ],
    'no-fallthrough': [
      'error',
      {
        allowEmptyCase: false,
        commentPattern: '',
        reportUnusedFallthroughComment: false,
      },
    ],
    'no-func-assign': [
      'error',
    ],
    'no-global-assign': [
      'error',
      {
        exceptions: [],
      },
    ],
    'no-implicit-coercion': [
      'error',
      {
        boolean: true,
        number: true,
        string: true,
        disallowTemplateShorthand: false,
        allow: [],
      },
    ],
    'no-implicit-globals': [
      'error',
      {
        lexicalBindings: false,
      },
    ],
    'no-implied-eval': [
      'error',
    ],
    'no-import-assign': [
      'error',
    ],
    'no-inline-comments': [
      'error',
      {
        ignorePattern: '',
      },
    ],
    'no-inner-declarations': [
      'error',
      'functions',
      {
        blockScopedFunctions: 'allow',
      },
    ],
    'no-invalid-regexp': [
      'error',
      {
        allowConstructorFlags: [],
      },
    ],
    'no-invalid-this': [
      'error',
      {
        capIsConstructor: true,
      },
    ],
    'no-irregular-whitespace': [
      'error',
      {
        skipComments: false,
        skipJSXText: false,
        skipRegExps: false,
        skipStrings: true,
        skipTemplates: false,
      },
    ],
    'no-iterator': [
      'error',
    ],
    'no-label-var': [
      'error',
    ],
    'no-labels': [
      'error',
      {
        allowLoop: false,
        allowSwitch: false,
      },
    ],
    'no-lone-blocks': [
      'error',
    ],
    'no-lonely-if': [
      'error',
    ],
    'no-loop-func': [
      'error',
    ],
    'no-loss-of-precision': [
      'error',
    ],
    'no-magic-numbers': [
      'error',
      {
        detectObjects: false,
        enforceConst: false,
        ignore: [],
        ignoreArrayIndexes: false,
        ignoreDefaultValues: false,
        ignoreClassFieldInitialValues: false,
        ignoreEnums: false,
        ignoreNumericLiteralTypes: false,
        ignoreReadonlyClassProperties: false,
        ignoreTypeIndexes: false,
      },
    ],
    'no-misleading-character-class': [
      'error',
      {
        allowEscape: false,
      },
    ],
    'no-multi-assign': [
      'error',
      {
        ignoreNonDeclaration: false,
      },
    ],
    'no-multi-str': [
      'error',
    ],
    'no-negated-condition': [
      'error',
    ],
    'no-nested-ternary': [
      'error',
    ],
    'no-new': [
      'error',
    ],
    'no-new-func': [
      'error',
    ],
    'no-new-object': [
      'error',
    ],
    'no-new-symbol': [
      'error',
    ],
    'no-new-wrappers': [
      'error',
    ],
    'no-nonoctal-decimal-escape': [
      'error',
    ],
    'no-obj-calls': [
      'error',
    ],
    'no-octal': [
      'error',
    ],
    'no-octal-escape': [
      'error',
    ],

    /*
     * NOTE: ignorePropertyModificationsFor and ignorePropertyModificationsForRegex are commented out,
     * because ESLint rejects them where props is false and stops with an error.
     * Give them only together with props: true.
     */
    'no-param-reassign': [
      'error',
      {
        props: false,
        // ignorePropertyModificationsFor: [],
        // ignorePropertyModificationsForRegex: [],
      },
    ],
    'no-plusplus': [
      'error',
      {
        allowForLoopAfterthoughts: false,
      },
    ],
    'no-promise-executor-return': [
      'error',
      {
        allowVoid: false,
      },
    ],
    'no-proto': [
      'error',
    ],
    'no-prototype-builtins': [
      'error',
    ],
    'no-redeclare': [
      'error',
      {
        builtinGlobals: true,
      },
    ],
    'no-regex-spaces': [
      'error',
    ],
    'no-restricted-exports': [
      'error',
      {
        restrictedNamedExports: [],
        restrictedNamedExportsPattern: '',
        restrictDefaultExports: {
          direct: false,
          named: false,
          defaultFrom: false,
          namedFrom: false,
          namespaceFrom: false,
        },
      },
    ],
    'no-restricted-globals': [
      'error',

      /*
       * NOTE: There are 0 or more rest parameters in the array
       * string | { name: string, message: string }
       */

      /*
       * NOTE: Commented out because this object form takes the place of the rest parameters,
       * and `globals` has no default.
       */
      // {
      //   globals: [
      //     'event',
      //     {
      //       name: 'fdescribe',
      //       message: 'Use describe instead.',
      //     },
      //   ],
      //   checkGlobalObject: false,
      //   globalObjects: [],
      // },
    ],
    'no-restricted-imports': [
      'error',

      /*
       * NOTE: There are 0 or more rest parameters in the array
       * string | { name: string, message: string }
       */

      /*
       * NOTE: Commented out because there is nothing to restrict by default.
       * An object in the rest parameters takes the keys of an element of `paths` below.
       * The object form takes the place of the rest parameters.
       * In an element of `paths`, give either `importNames` or `allowImportNames`, never both.
       * An element of `patterns` can also be a string, where every element is one.
       * In an element of `patterns`, give either `group` or `regex`, never both.
       * Of the import name keys there, only `importNames` and `importNamePattern` can be given together.
       */
      // {
      //   paths: [
      //     {
      //       name: 'module-name',
      //       message: 'Use another module.',
      //       importNames: ['alpha'],
      //       allowImportNames: ['beta'],
      //       allowTypeImports: false,
      //     },
      //   ],
      //   patterns: [
      //     {
      //       group: ['module-name/*'],
      //       regex: '^module-name/',
      //       importNames: ['alpha'],
      //       importNamePattern: '^alpha',
      //       allowImportNames: ['beta'],
      //       allowImportNamePattern: '^beta',
      //       message: 'Use another module.',
      //       caseSensitive: false,
      //       allowTypeImports: false,
      //     },
      //   ],
      // },
    ],
    'no-restricted-properties': [
      'error',

      /*
       * NOTE: There are 0 or more rest parameters in the array
       */
      // { object?: string, property: string, message?: string }

      /*
       * NOTE: Commented out because there is nothing to restrict by default.
       * Each element needs `object` or `property`.
       */
      // {
      //   object: 'alpha',
      //   property: 'beta',
      //   message: 'Use gamma instead.',
      // },

      /*
       * NOTE: `allowObjects` goes with `property` alone.
       */
      // {
      //   property: 'beta',
      //   allowObjects: ['alpha'],
      // },

      /*
       * NOTE: `allowProperties` goes with `object` alone.
       */
      // {
      //   object: 'alpha',
      //   allowProperties: ['beta'],
      // },
    ],
    'no-restricted-syntax': [
      'error',

      /*
       * NOTE: There are 0 or more rest parameters in the array
       * string | { selector: string, message: string }
       */
    ],
    'no-return-assign': [
      'error',
      'except-parens',
    ],
    'no-return-await': [
      'error',
    ],
    'no-script-url': [
      'error',
    ],
    'no-self-assign': [
      'error',
      {
        props: true,
      },
    ],
    'no-self-compare': [
      'error',
    ],
    'no-sequences': [
      'error',
      {
        allowInParentheses: true,
      },
    ],
    'no-setter-return': [
      'error',
    ],
    'no-shadow': [
      'error',
      {
        builtinGlobals: false,
        hoist: 'functions',
        ignoreOnInitialization: false,
        allow: [],
        ignoreTypeValueShadow: true,
        ignoreFunctionTypeParameterNameValueShadow: true,
      },
    ],
    'no-shadow-restricted-names': [
      'error',
      {
        reportGlobalThis: true,
      },
    ],
    'no-sparse-arrays': [
      'error',
    ],
    'no-template-curly-in-string': [
      'error',
    ],
    'no-ternary': [
      'error',
    ],
    'no-this-before-super': [
      'error',
    ],
    'no-throw-literal': [
      'error',
    ],
    'no-undef': [
      'error',
      {
        typeof: false,
      },
    ],
    'no-undef-init': [
      'error',
    ],
    'no-undefined': [
      'error',
    ],
    'no-underscore-dangle': [
      'error',
      {
        allow: [],
        allowAfterThis: false,
        allowAfterSuper: false,
        allowAfterThisConstructor: false,
        enforceInMethodNames: false,
        enforceInClassFields: false,
        allowFunctionParams: true,
        allowInArrayDestructuring: true,
        allowInObjectDestructuring: true,
      },
    ],
    'no-unexpected-multiline': [
      'error',
    ],
    'no-unmodified-loop-condition': [
      'error',
      {
        checkConditionalExpressions: false,
      },
    ],
    'no-unneeded-ternary': [
      'error',
      {
        defaultAssignment: true,
      },
    ],
    'no-unreachable': [
      'error',
    ],
    'no-unreachable-loop': [
      'error',
      {
        ignore: [],
      },
    ],
    'no-unsafe-finally': [
      'error',
    ],
    'no-unsafe-negation': [
      'error',
      {
        enforceForOrderingRelations: false,
      },
    ],
    'no-unsafe-optional-chaining': [
      'error',
      {
        disallowArithmeticOperators: false,
      },
    ],
    'no-unused-expressions': [
      'error',
      {
        allowShortCircuit: false,
        allowTernary: false,
        allowTaggedTemplates: false,
        enforceForJSX: false,
        ignoreDirectives: false,
      },
    ],
    'no-unused-labels': [
      'error',
    ],
    'no-unused-private-class-members': [
      'error',
    ],
    'no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '',
        args: 'after-used',
        argsIgnorePattern: '',
        caughtErrors: 'none',
        caughtErrorsIgnorePattern: '',
        ignoreRestSiblings: false,
        destructuredArrayIgnorePattern: '',
        ignoreClassWithStaticInitBlock: false,
        ignoreUsingDeclarations: false,
        reportUsedIgnorePattern: false,
      },
    ],
    'no-use-before-define': [
      'error',
      {
        functions: true,
        classes: true,
        variables: true,
        allowNamedExports: false,
        enums: true,
        typedefs: true,
        ignoreTypeReferences: true,
      },
    ],
    'no-useless-assignment': [
      'error',
    ],
    'no-useless-backreference': [
      'error',
    ],
    'no-useless-call': [
      'error',
    ],
    'no-useless-catch': [
      'error',
    ],
    'no-useless-computed-key': [
      'error',
      {
        enforceForClassMembers: false,
      },
    ],
    'no-useless-concat': [
      'error',
    ],
    'no-useless-constructor': [
      'error',
    ],
    'no-useless-escape': [
      'error',
      {
        allowRegexCharacters: [],
      },
    ],
    'no-useless-rename': [
      'error',
      {
        ignoreDestructuring: false,
        ignoreImport: false,
        ignoreExport: false,
      },
    ],
    'no-useless-return': [
      'error',
    ],
    'no-var': [
      'error',
    ],
    'no-void': [
      'error',
      {
        allowAsStatement: false,
      },
    ],
    'one-var': [
      'error',
      'always',

      /*
       * NOTE: Commented out because either object form below takes the place of the string above.
       */
      // {
      //   separateRequires: false,
      //   var: 'always',
      //   let: 'always',
      //   const: 'always',
      //   using: 'always',
      //   awaitUsing: 'always',
      // },
      // {
      //   initialized: 'always',
      //   uninitialized: 'always',
      // },
    ],
    'no-warning-comments': [
      'error',
      {
        terms: [
          'todo',
          'fixme',
          'xxx',
        ],
        location: 'start',
        decoration: undefined, // When disable `decoration` field, give undefined instead of empty array
      },
    ],
    'no-with': [
      'error',
    ],
    'object-shorthand': [
      'error',
      'always',
      {
        avoidQuotes: false,
        ignoreConstructors: false,
        avoidExplicitReturnArrows: false,
        methodsIgnorePattern: '',
      },
    ],
    'operator-assignment': [
      'error',
      'always',
    ],
    'prefer-arrow-callback': [
      'error',
      {
        allowNamedFunctions: false,
        allowUnboundThis: true,
      },
    ],
    'prefer-const': [
      'error',
      {
        destructuring: 'any',
        ignoreReadBeforeAssign: false,
      },
    ],
    'prefer-destructuring': [
      'error',
      {
        array: true,
        object: true,

        /*
         * NOTE: Commented out because these set the options per node type,
         * in place of the two above, and the schema rejects a mix of the two forms.
         */
        // VariableDeclarator: {
        //   array: true,
        //   object: true,
        // },
        // AssignmentExpression: {
        //   array: true,
        //   object: true,
        // },
      },
      {
        enforceForRenamedProperties: false,
      },
    ],
    'prefer-exponentiation-operator': [
      'error',
    ],
    'prefer-named-capture-group': [
      'error',
    ],
    'prefer-numeric-literals': [
      'error',
    ],
    'prefer-object-has-own': [
      'error',
    ],
    'prefer-object-spread': [
      'error',
    ],
    'prefer-promise-reject-errors': [
      'error',
      {
        allowEmptyReject: false,
      },
    ],
    'prefer-regex-literals': [
      'error',
      {
        disallowRedundantWrapping: false,
      },
    ],
    'prefer-rest-params': [
      'error',
    ],
    'prefer-spread': [
      'error',
    ],
    'prefer-template': [
      'error',
    ],
    'preserve-caught-error': [
      'error',
      {
        requireCatchParameter: false,
        errorClassNames: [],
      },
    ],
    radix: [
      'error',
      'always',
    ],
    'require-atomic-updates': [
      'error',
      {
        allowProperties: false,
      },
    ],
    'require-await': [
      'error',
    ],
    'require-unicode-regexp': [
      'error',
      {
        /*
         * NOTE: Commented out because either flag is accepted unless this is given.
         * The value is 'u' or 'v'.
         */
        // requireFlag: 'u',
      },
    ],
    'require-yield': [
      'error',
    ],
    'sort-imports': [
      'error',
      {
        ignoreCase: false,
        ignoreDeclarationSort: false,
        ignoreMemberSort: false,
        memberSyntaxSortOrder: [
          'none',
          'all',
          'multiple',
          'single',
        ],
        allowSeparatedGroups: false,
      },
    ],
    'sort-keys': [
      'error',
      'asc',
      {
        caseSensitive: true,
        minKeys: 2,
        natural: false,
        allowLineSeparatedGroups: false,
        ignoreComputedKeys: false,
      },
    ],
    'sort-vars': [
      'error',
      {
        ignoreCase: false,
      },
    ],
    strict: [
      'error',
      'safe',
    ],
    'symbol-description': [
      'error',
    ],
    'unicode-bom': [
      'error',
      'never',
    ],
    'use-isnan': [
      'error',
      {
        enforceForSwitchCase: true,
        enforceForIndexOf: false,
      },
    ],
    'valid-typeof': [
      'error',
      {
        requireStringLiterals: false,
      },
    ],
    'vars-on-top': [
      'error',
    ],
    yoda: [
      'error',
      'never',
      {
        exceptRange: false,
        onlyEquality: false,
      },
    ],
  },
}
