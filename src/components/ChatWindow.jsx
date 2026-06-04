import React, { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'

/**
 * ChatWindow
 * Scrollable conversation log that keeps the latest message in view.
 * Props:
 *   messages – Array<{ id, role, text }>
 *   loading  – boolean (shows the typing indicator at the end)
 */
export default function ChatWindow({ messages, loading }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  return (
    <div className="chat__window" role="log" aria-live="polite" aria-label="Conversation">
      {messages.map((message) => (
        <ChatMessage key={message.id} role={message.role} text={message.text} />
      ))}
      {loading && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  )
}
