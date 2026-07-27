export interface AutoCloseSettingsInput {
  names: string[]
  keep: number
}

export interface MinimalTabGroup {
  id: number
  title?: string
}

/**
 * Decide which tab groups should be closed.
 *
 * For each configured name (case-insensitive, trimmed), matching groups are
 * sorted newest-first by id and the newest `keep` are retained; the ids of the
 * remaining (older) groups are returned.
 */
export function computeGroupsToClose(
  tabGroups: readonly MinimalTabGroup[],
  settings: AutoCloseSettingsInput,
): number[] {
  const keep = Math.max(0, Math.floor(settings.keep))

  const names = [
    ...new Set(
      settings.names
        .map(name => name.trim().toLowerCase())
        .filter(name => name.length > 0),
    ),
  ]
  if (names.length === 0) return []

  const idsToClose: number[] = []
  for (const name of names) {
    const matching = tabGroups
      .filter(group => (group.title ?? '').trim().toLowerCase() === name)
      .sort((a, b) => b.id - a.id)

    for (const group of matching.slice(keep)) {
      idsToClose.push(group.id)
    }
  }

  return idsToClose
}
