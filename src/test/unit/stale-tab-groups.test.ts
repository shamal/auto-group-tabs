import { describe, it, expect } from 'vitest'
import { computeGroupsToClose } from '@/util/stale-tab-groups'

const groups = (...specs: Array<[number, string]>) =>
  specs.map(([id, title]) => ({ id, title }))

describe('computeGroupsToClose', () => {
  it('keeps the newest `keep` matching groups and closes the rest', () => {
    const tabGroups = groups(
      [1, 'Claude (MCP)'],
      [2, 'Claude (MCP)'],
      [3, 'Claude (MCP)'],
      [4, 'Claude (MCP)'],
      [5, 'Claude (MCP)'],
      [6, 'Claude (MCP)'],
    )
    expect(
      computeGroupsToClose(tabGroups, { names: ['Claude (MCP)'], keep: 5 }),
    ).toEqual([1])
  })

  it('matches names case-insensitively and trimmed', () => {
    const tabGroups = groups([10, 'Claude (MCP)'], [11, '  claude (mcp) '])
    expect(
      computeGroupsToClose(tabGroups, { names: ['CLAUDE (MCP)'], keep: 1 }),
    ).toEqual([10])
  })

  it('never touches non-matching groups', () => {
    const tabGroups = groups([1, 'Work'], [2, 'Personal'], [3, 'Work'])
    expect(
      computeGroupsToClose(tabGroups, { names: ['Claude'], keep: 0 }),
    ).toEqual([])
  })

  it('is a no-op when names list is empty', () => {
    const tabGroups = groups([1, 'Claude'], [2, 'Claude'])
    expect(computeGroupsToClose(tabGroups, { names: [], keep: 0 })).toEqual([])
  })

  it('closes all matching groups when keep is 0', () => {
    const tabGroups = groups([1, 'Claude'], [2, 'Claude'])
    expect(
      computeGroupsToClose(tabGroups, { names: ['Claude'], keep: 0 }).sort((a, b) => a - b),
    ).toEqual([1, 2])
  })

  it('applies keep independently per name', () => {
    const tabGroups = groups(
      [1, 'Claude'],
      [2, 'Claude'],
      [3, 'Claude'],
      [4, 'Claude (MCP)'],
      [5, 'Claude (MCP)'],
      [6, 'Claude (MCP)'],
    )
    expect(
      computeGroupsToClose(tabGroups, {
        names: ['Claude', 'Claude (MCP)'],
        keep: 2,
      }).sort((a, b) => a - b),
    ).toEqual([1, 4])
  })

  it('clamps negative keep to 0', () => {
    const tabGroups = groups([1, 'Claude'], [2, 'Claude'])
    expect(
      computeGroupsToClose(tabGroups, { names: ['Claude'], keep: -3 }).sort((a, b) => a - b),
    ).toEqual([1, 2])
  })

  it('does not double-count duplicate names', () => {
    const tabGroups = groups([1, 'Claude'], [2, 'Claude'], [3, 'Claude'])
    expect(
      computeGroupsToClose(tabGroups, { names: ['Claude', 'CLAUDE ', ' claude'], keep: 1 }).sort((a, b) => a - b),
    ).toEqual([1, 2])
  })
})
