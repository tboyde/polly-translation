/**
 * Request a translation from the backend.
 * @param {string} text          - the text to translate
 * @param {string} languageCode  - target language code (e.g. 'fr'); the server
 *                                  validates it against the shared allow-list.
 * @returns {Promise<string>} the translated text
 */
export async function translateText(text, languageCode) {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language: languageCode }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Translation request failed.')
  }

  return data.translation
}
