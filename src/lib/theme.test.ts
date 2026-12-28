import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  THEME_BOOT_SCRIPT,
  THEME_STORAGE_KEY,
  applyTheme,
  readThemePreference,
  resolveTheme,
  saveThemePreference,
} from './theme'

function mockMatchMedia(dark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: dark, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  )
}

describe('theme', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
    mockMatchMedia(false)
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('defaults to light and ignores junk values', () => {
    expect(readThemePreference()).toBe('light')
    localStorage.setItem(THEME_STORAGE_KEY, 'neon')
    expect(readThemePreference()).toBe('light')
  })

  it('resolves "Match device" from the OS setting', () => {
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('saves the choice and marks the document', () => {
    expect(saveThemePreference('dark')).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')

    mockMatchMedia(true)
    saveThemePreference('system')
    expect(document.documentElement.dataset.theme).toBe('dark')
    saveThemePreference('light')
    expect(applyTheme()).toBe('light')
  })

  it('boot script applies the stored theme before the app loads', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    new Function(THEME_BOOT_SCRIPT)()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
