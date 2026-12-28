/**
 * Error reports and the person's say over them. They are off unless the person
 * turns them on: the core library reports to its original authors, not to Eitny, so `atc` always tells
 * it the answer instead of leaving the choice to the library's own default (on).
 */

import type { ResolvedConfig } from '../config/index.js'

/** What the core is told: a flag, else the config, whose default is off. */
export function telemetryConsent(flag: boolean | undefined, config: Pick<ResolvedConfig, 'values'>): boolean {
  return flag ?? config.values.telemetry.enabled
}
