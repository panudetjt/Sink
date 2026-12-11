import { describe, expect, it } from 'vitest'
import { getTokenFromHash, isTokenOnlyLogin } from '../../app/utils/auth-token'

describe('auth token utils', () => {
  describe('getTokenFromHash', () => {
    it('reads the token from a URL hash', () => {
      expect(getTokenFromHash('#token=SinkCool')).toBe('SinkCool')
    })

    it('reads the token among other hash parameters', () => {
      expect(getTokenFromHash('#tab=d1&token=abc123')).toBe('abc123')
    })

    it('ignores hashes without a usable token', () => {
      expect(getTokenFromHash(undefined)).toBeNull()
      expect(getTokenFromHash('')).toBeNull()
      expect(getTokenFromHash('#dashboard-main')).toBeNull()
      expect(getTokenFromHash('#token')).toBeNull()
      expect(getTokenFromHash('#token=')).toBeNull()
      expect(getTokenFromHash('#Token=abc123')).toBeNull()
    })
  })

  describe('isTokenOnlyLogin', () => {
    it('enables the mode only for an explicit true', () => {
      expect(isTokenOnlyLogin(true)).toBe(true)
      expect(isTokenOnlyLogin('true')).toBe(true)
    })

    it('keeps the mode off for everything else, including the string "false"', () => {
      for (const value of [false, 'false', '', '1', undefined, null])
        expect(isTokenOnlyLogin(value)).toBe(false)
    })
  })
})
