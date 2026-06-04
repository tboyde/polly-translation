import React from 'react'

/**
 * ChatMessage
 * A single bubble in the conversation, styled like a boarding-pass stub.
 * Props:
 *   role      – 'system' | 'user' | 'bot' | 'error'
 *   text      – string
 *   language  – string (destination language label; shown on 'bot' messages)
 */
export default function ChatMessage({ role, text, language }) {
  return (
    <div className={`message message--${role}`}>
      <div className="message__bubble">
        {(role === 'system' || role === 'bot') && (
          <span className="message__route">
            <span>Polly</span>
            {role === 'bot' && language && (
              <span className="message__route-dest">
                <span aria-hidden="true">✈</span> {language}
              </span>
            )}
          </span>
        )}
        {role === 'user' && (
          <span className="message__route message__route--origin">You</span>
        )}
        <p className="message__text">{text}</p>
      </div>
    </div>
  )
}
