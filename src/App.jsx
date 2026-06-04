import React, { useState } from 'react'

import Header from './components/Header'
import ChatWindow from './components/ChatWindow'
import ChatComposer from './components/ChatComposer'
import LanguageSelector from './components/LanguageSelector'
import { translateText } from './services/translateText'
import { DEFAULT_LANGUAGE, getLanguageLabel } from './constants/languages'

const INTRO_MESSAGE = {
  id: 'intro',
  role: 'system',
  text: 'Hi, I\'m Polly, your ai-translation assistant! Please select the language you want me to translate into, type your text and hit send!',
}

let messageCounter = 0
const nextId = () => `msg-${++messageCounter}`

export default function App() {
  const [messages, setMessages] = useState([INTRO_MESSAGE])
  const [draft, setDraft] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState(DEFAULT_LANGUAGE)
  const [loading, setLoading] = useState(false)

  const canSend = draft.trim().length > 0 && !loading

  async function handleSend() {
    const text = draft.trim()
    if (!text || loading) return

    const language = getLanguageLabel(selectedLanguage)
    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text }])
    setDraft('')
    setLoading(true)

    try {
      const translation = await translateText(text, selectedLanguage)
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'bot', text: translation, language },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'error',
          text: err?.message || 'Translation failed. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <div className="card chat">
          <ChatWindow messages={messages} loading={loading} />
          <ChatComposer
            value={draft}
            onChange={setDraft}
            onSend={handleSend}
            disabled={!canSend}
          />
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onChange={setSelectedLanguage}
          />
        </div>
      </main>
    </div>
  )
}
