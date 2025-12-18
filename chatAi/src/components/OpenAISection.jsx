import { useState } from 'react'

function OpenAISection({ user }) {
  const [prompt, setPrompt] = useState('Explique-moi Firebase App Check en une phrase courte.')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const callOpenAI = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setAnswer('')

    const simulated = (prompt || '').trim()
      ? 'Firebase App Check protège ton app en vérifiant chaque requête avec un jeton sécurisé.'
      : 'Ajoute un prompt pour générer une réponse.'

    setTimeout(() => {
      setAnswer(simulated)
      setLoading(false)
    }, 250)
  }

  return (
    <div className="panel">
      <form className="stack" onSubmit={callOpenAI}>
        <label>
          Prompt envoyé (simulation locale)
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Demande courte pour OpenAI"
          />
        </label>
        <button className="primary" type="submit" disabled={loading || !prompt}>
          {loading ? 'Génération…' : 'Générer une réponse (mock)'}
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
        <li>Mode démo : la réponse est simulée localement, sans appel réseau ni Function.</li>
      </ul>
    </div>
  )
}

export default OpenAISection
