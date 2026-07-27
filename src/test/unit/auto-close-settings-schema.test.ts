import { describe, it, expect } from 'vitest'
import { AutoCloseSettingsSchema } from '@/util/schemas'

describe('AutoCloseSettingsSchema', () => {
  it('applies defaults for an empty object', () => {
    expect(AutoCloseSettingsSchema.parse({})).toEqual({
      names: ['Claude (MCP)', 'Claude'],
      keep: 5,
    })
  })

  it('accepts explicit values', () => {
    expect(
      AutoCloseSettingsSchema.parse({ names: ['Foo'], keep: 2 }),
    ).toEqual({ names: ['Foo'], keep: 2 })
  })

  it('rejects a negative keep', () => {
    expect(AutoCloseSettingsSchema.safeParse({ keep: -1 }).success).toBe(false)
  })

  it('rejects a non-integer keep', () => {
    expect(AutoCloseSettingsSchema.safeParse({ keep: 2.5 }).success).toBe(false)
  })

  it('fails to parse a non-object', () => {
    expect(AutoCloseSettingsSchema.safeParse('nope').success).toBe(false)
  })
})
