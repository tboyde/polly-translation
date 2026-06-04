import React from 'react'

/**
 * ChatComposer
 * The message input row — a growable textarea plus a send button.
 * Enter sends; Shift+Enter inserts a newline.
 * Props:
 *   value     – string
 *   onChange  – (value: string) => void
 *   onSend    – () => void
 *   disabled  – boolean (disables the send button; e.g. empty or in flight)
 */
export default function ChatComposer({ value, onChange, onSend, disabled }) {
  function handleSubmit(e) {
    e.preventDefault()
    if (!disabled) onSend()
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!disabled) onSend()
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        className="composer__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your text…"
        rows={1}
        aria-label="Text to translate"
      />
      <button
        type="submit"
        className="composer__send"
        disabled={disabled}
        aria-label="Send"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </form>
  )
}
