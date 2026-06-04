require('dotenv').config();

const express = require('express');
const rateLimit = require('express-rate-limit');
const OpenAI = require('openai');

// Same allow-list the client bundles — single source of truth.
const LANGUAGES = require('./src/constants/languages.json');

const app = express();
const PORT = 3000;

const MAX_TEXT_LENGTH = 2000;
const MAX_OUTPUT_TOKENS = 1000;
const REQUEST_TIMEOUT_MS = 30000;

// code -> label, used to validate input and build the prompt server-side.
const LANGUAGE_LABELS = new Map(LANGUAGES.map((lang) => [lang.code, lang.label]));

const openai = new OpenAI({
  apiKey: process.env.AI_KEY,
  baseURL: process.env.AI_URL,
  timeout: REQUEST_TIMEOUT_MS,
  maxRetries: 2,
});

// Reject oversized bodies before they are parsed.
app.use(express.json({ limit: '16kb' }));

// Throttle per IP so the (paid) API key can't be drained by a flood of requests.
const translateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please slow down and try again shortly.' },
});

app.post('/api/translate', translateLimiter, async (req, res) => {
  const { text, language } = req.body || {};

  if (typeof text !== 'string' || typeof language !== 'string') {
    return res.status(400).json({ error: 'Both "text" and "language" are required.' });
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return res.status(400).json({ error: 'Text to translate cannot be empty.' });
  }
  if (trimmed.length > MAX_TEXT_LENGTH) {
    return res
      .status(413)
      .json({ error: `Text is too long (max ${MAX_TEXT_LENGTH} characters).` });
  }

  // Validate against the allow-list rather than interpolating client text into the prompt.
  const targetLabel = LANGUAGE_LABELS.get(language);
  if (!targetLabel) {
    return res.status(400).json({ error: 'Unsupported language.' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: process.env.AI_MODEL,
      max_completion_tokens: MAX_OUTPUT_TOKENS,
      messages: [
        {
          role: 'system',
          content: `Your name is Polygot, a helpful and precise translator. You translate the user's text into ${targetLabel}. Always respond with only the translated text, without any explanations, quotes, or additional formatting. If the input text is empty or cannot be translated, respond with an empty string.`,
        },
        { role: 'user', content: trimmed },
      ],
    });

    const translation = (response.choices[0]?.message?.content ?? '').trim();
    res.json({ translation });
  } catch (error) {
    console.error('Translation failed:', error);
    res.status(502).json({ error: 'Translation request failed.' });
  }
});

app.listen(PORT, (error) => {
  if (!error)
    console.log('Server is Successfully Running, and App is listening on port ' + PORT);
  else
    console.log("Error occurred, server can't start", error);
});
