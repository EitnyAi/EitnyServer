import { describe, expect, it } from 'vitest'
import { resolveConfig } from '../config/index.js'
import { telemetryConsent } from './notice.js'

const config = (fileText?: string) => resolveConfig({ env: {}, ...(fileText ? { fileText } : {}) })
const chosen = (enabled: boolean) => config(JSON.stringify({ version: 4, telemetry: { enabled } }))

describe('telemetryConsent', () => {
  it.each([
    ['a --telemetry flag wins', true, chosen(false), true],
    ['an explicit config value is passed on', undefined, chosen(false), false],
    ['an explicit true is passed on too', undefined, chosen(true), true],
    ['the default is off, whatever the core would do', undefined, config(), false],
  ] as const)('%s', (_name, flag, c, expected) => {
    expect(telemetryConsent(flag, c)).toBe(expected)
  })
})
