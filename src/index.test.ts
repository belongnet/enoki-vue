import { expect, test } from 'vitest'

import * as exports from './index.js'

test('exports', () => {
  expect(Object.keys(exports)).toMatchInlineSnapshot(`
    [
      "useEnokiFlow",
      "useZkLogin",
      "useZkLoginSession",
      "useAuthCallback",
      "enokiFlow",
      "_EnokiFlowKey",
      "EnokiPlugin",
    ]
  `)
})
