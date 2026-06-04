import React from 'react'

/**
 * TypingIndicator
 * A bot-styled bubble with animated dots, shown while a translation is in flight.
 */
export default function TypingIndicator() {
  return (
    <div className="message message--bot" aria-live="polite" aria-label="Translating">
      <div className="message__bubble message__bubble--typing" aria-hidden="true">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  )
}
