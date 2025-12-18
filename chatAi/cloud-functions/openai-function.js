// Exemple de callable Cloud Function protégée (client → Function → OpenAI)
import { onCall, HttpsError } from 'firebase-functions/v2/https'
import * as logger from 'firebase-functions/logger'
import { initializeApp } from 'firebase-admin/app'

initializeApp()

export const callOpenAI = onCall({
  region: 'us-central1',
  secrets: ['OPENAI_API_KEY'],
  cors: true,
}, async (request) => {
  const { prompt, uid } = request.data || {}
  if (!prompt) throw new HttpsError('invalid-argument', 'Le champ prompt est requis')

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new HttpsError('failed-precondition', 'Clé OpenAI manquante')

  logger.info('Appel OpenAI', { uid: uid || 'anon' })

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Tu es un assistant concis.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 120,
    }),
  })

  if (!response.ok) {
    logger.error('OpenAI error', { status: response.status, statusText: response.statusText })
    throw new HttpsError('internal', 'Erreur OpenAI')
  }

  const json = await response.json()
  const text = json?.choices?.[0]?.message?.content || 'Pas de réponse'
  return { text }
})
