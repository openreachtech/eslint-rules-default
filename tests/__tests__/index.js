import mainExports, * as packageEntry from '../../lib/index.js'

import core from '../../configurations/core.js'
import deprecated from '../../configurations/deprecated.js'

describe('main exports', () => {
  describe('to have property', () => {
    const cases = [
      {
        args: {
          propertyName: 'core',
          ruleSet: core,
        },
      },
    ]

    test.each(cases)('property: $args.propertyName', ({ args }) => {
      expect(mainExports)
        .toHaveProperty(
          args.propertyName,
          args.ruleSet
        )
    })
  })
})

describe('main exports', () => {
  describe('named export', () => {
    describe('as deprecated', () => {
      describe('when imported', () => {
        test('should be the deprecated ruleset', () => {
          const expected = deprecated

          expect(packageEntry)
            .toHaveProperty('deprecated', expected)
        })
      })
    })
  })
})
