import {
  ESLint,
} from 'eslint'

declare module '@openreachtech/eslint-rules-default' {
  const core: ESLint.ConfigData
  const deprecated: ESLint.ConfigData

  const configurationHash: {
    core: ESLint.ConfigData
  }

  export default configurationHash

  export {
    deprecated,
  }
}
