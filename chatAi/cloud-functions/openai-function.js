// Exemple de Function HTTPS avec CORS explicit pour éviter les erreurs côté client
import { onRequest, HttpsError } from 'firebase-functions/v2/https'
import * as logger from 'firebase-functions/logger'
import { initializeApp } from 'firebase-admin/app'

initializeApp()

export const callOpenAI = onRequest(
  {
    region: 'us-central1',
    secrets: ['OPENAI_API_KEY'],
  },
  async (request, response) => {
    const origin = request.headers.origin || '*'
    response.set('Access-Control-Allow-Origin', origin)
    response.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    response.set('Access-Control-Allow-Methods', 'POST, OPTIONS')

    // Répondre immédiatement aux pré-vols CORS
    if (request.method === 'OPTIONS') {
      return response.status(204).send('')
    }

    if (request.method !== 'POST') {
      return response.status(405).json({ error: 'Méthode non autorisée' })
    }

    const { prompt, uid } = request.body || {}
    if (!prompt) throw new HttpsError('invalid-argument', 'Le champ prompt est requis')

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) throw new HttpsError('failed-precondition', 'Clé OpenAI manquante')

    logger.info('Appel OpenAI', { uid: uid || 'anon' })

    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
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

    if (!openAIResponse.ok) {
      logger.error('OpenAI error', {
        status: openAIResponse.status,
        statusText: openAIResponse.statusText,
      })
      throw new HttpsError('internal', 'Erreur OpenAI')
    }

    const json = await openAIResponse.json()
    const text = json?.choices?.[0]?.message?.content || 'Pas de réponse'

    response.status(200).json({ text })
  }
)
