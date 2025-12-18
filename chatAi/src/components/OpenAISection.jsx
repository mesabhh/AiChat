import { useState } from 'react'
import { httpsCallable } from 'firebase/functions'
import { functions } from '../firebase'

function OpenAISection({ user }) {
  const [prompt, setPrompt] = useState('Explique-moi Firebase App Check en une phrase courte.')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const callOpenAI = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setAnswer('')
    try {
      const callable = httpsCallable(functions, 'callOpenAI')
      const { data } = await callable({ prompt, uid: user?.uid || 'anon' })
      setAnswer(data?.text || 'Pas de réponse retournée')
    } catch (err) {
      setError(err.message || 'Erreur lors de l’appel OpenAI')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel">
      <form className="stack" onSubmit={callOpenAI}>
        <label>
          Prompt envoyé à la Cloud Function
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Demande courte pour OpenAI"
          />
        </label>
        <button className="primary" type="submit" disabled={loading || !prompt}>
          {loading ? 'Appel en cours…' : 'Appeler OpenAI via Function'}
        </button>
      </form>

      {answer && (
        <div className="result">
          <p className="label">Réponse</p>
          <p>{answer}</p>
        </div>
      )}
      {error && <p className="error">{error}</p>}

      <ul className="notes">
        <li>client → callable Function <code>callOpenAI</code> → SDK OpenAI côté serveur.</li>
        <li>La clé OpenAI reste dans les config Functions (process.env.OPENAI_API_KEY).</li>
        <li>Fonction hébergée dans la région définie par VITE_FUNCTIONS_REGION.</li>
      </ul>
    </div>
  )
}

export default OpenAISection
