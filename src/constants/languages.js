import languages from './languages.json'

/**
 * Single source of truth for the languages the app supports.
 * The raw data lives in languages.json so the Express server can read the
 * same allow-list (via require) that the client bundles (via import).
 * Add a language there and it flows to the selector, the result view,
 * the translation request, and the server-side validation automatically.
 */
export const LANGUAGES = languages

export const DEFAULT_LANGUAGE = LANGUAGES[0].code

export function getLanguageLabel(code) {
  return LANGUAGES.find((lang) => lang.code === code)?.label ?? code
}
