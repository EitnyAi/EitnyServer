import { describe, expect, it } from 'vitest'
import type { DataFolderEnv } from '@atomic-chat/core/host'
import { resolveAtcPaths } from './paths.js'

const linux = (env: NodeJS.ProcessEnv = {}): DataFolderEnv => ({
  platform: 'linux',
  env,
  homedir: '/home/u',
  exists: () => false,
  readFile: () => undefined,
})

describe('resolveAtcPaths', () => {
  it('defaults to the core CLI folder and derives the atc files', () => {
    const paths = resolveAtcPaths(linux())
    expect(paths.dataFolder).toBe('/home/u/.local/share/atomic-chat-cli/data')
    expect(paths.configFile).toBe('/home/u/.local/share/atomic-chat-cli/data/atc/config.json')
    expect(paths.daemonRecord).toBe('/home/u/.local/share/atomic-chat-cli/data/atc/run/daemon.json')
    expect(paths.engineLog).toBe('/home/u/.local/share/atomic-chat-cli/data/atc/logs/engines.log')
    // The core's layout joins with the host's separator; only its shape is asserted here.
    expect(paths.layout.core.instanceLock).toMatch(/atomic-core[\\/]instance\.lock$/)
  })

  it('uses Windows path rules for a Windows environment', () => {
    const paths = resolveAtcPaths({
      ...linux(),
      platform: 'win32',
      env: { APPDATA: 'C:\\Users\\u\\AppData\\Roaming' },
      homedir: 'C:\\Users\\u',
    })
    expect(paths.dataFolder).toBe('C:\\Users\\u\\AppData\\Roaming\\atomic-chat-cli\\data')
    expect(paths.configFile).toBe('C:\\Users\\u\\AppData\\Roaming\\atomic-chat-cli\\data\\atc\\config.json')
  })

  it('prefers the flag over the environment', () => {
    expect(resolveAtcPaths(linux({ ATC_DATA_FOLDER: '/from-env' })).dataFolder).toBe('/from-env')
    expect(resolveAtcPaths(linux({ ATC_DATA_FOLDER: '/from-env' }), '/from-flag').dataFolder).toBe(
      '/from-flag'
    )
  })

  it.each(['EitnyChat', 'Atomic Chat'])('refuses the folder of the desktop app %s', (app) => {
    expect(() => resolveAtcPaths(linux(), `/home/u/.local/share/${app}/data`)).toThrow(/data folder/)
  })

  it('refuses a folder that EitnyChat was moved to', () => {
    const settings = '/home/u/.local/share/chat.eitny.app/settings.json'
    const env = {
      ...linux(),
      readFile: (path: string) =>
        path === settings ? JSON.stringify({ data_folder: '/mnt/models' }) : undefined,
    }
    expect(() => resolveAtcPaths(env, '/mnt/models')).toThrow(/data folder/)
    expect(resolveAtcPaths(env, '/mnt/other').dataFolder).toBe('/mnt/other')
  })
})
