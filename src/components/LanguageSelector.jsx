import React from 'react'
import { LANGUAGES } from '../constants/languages'

/**
 * LanguageSelector
 * A row of flag buttons for choosing the target language. The active flag is
 * outlined. Built on radio inputs (visually hidden) for keyboard + a11y support.
 * Props:
 *   selectedLanguage  – string   (single language code)
 *   onChange          – (code: string) => void
 */
export default function LanguageSelector({ selectedLanguage, onChange }) {
  return (
    <fieldset className="lang-bar">
      <legend className="lang-bar__legend">
        <span aria-hidden="true">✈</span> Destination
      </legend>
      <div className="lang-bar__flags">
        {LANGUAGES.map(({ code, label, flag }) => (
          <label
            key={code}
            className={`lang-bar__option${selectedLanguage === code ? ' lang-bar__option--active' : ''}`}
            title={label}
          >
            <input
              type="radio"
              name="language"
              value={code}
              checked={selectedLanguage === code}
              onChange={() => onChange(code)}
              className="sr-only"
            />
            <img src={flag} alt={label} className="lang-bar__flag" />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
