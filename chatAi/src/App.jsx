import { useMemo, useState } from 'react'
import './App.css'
import AuthPanel from './components/AuthPanel'
import FirestorePanel from './components/FirestorePanel'
import StoragePanel from './components/StoragePanel'
import OpenAISection from './components/OpenAISection'

const services = [
  'Auth (Google + GitHub)',
  'Firestore CRUD',
  'Storage upload',
  'App Check + reCAPTCHA',
  'OpenAI via Cloud Function',
  'Hosting',
]

function App() {
  const [user, setUser] = useState(null)

  const checklist = useMemo(
    () => [
      'Intro & repo push',
      'Auth demo + push',
      'Firestore CRUD + push',
      'Storage upload + push',
      'App Check + push',
      'OpenAI function + push',
      'Hosting + push',
      'Final demo + outro',
    ],
    [],
  )

  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Examen final · Firebase + OpenAI</p>
          <h1>AI Chat Studio</h1>
          <p className="lede">
            Créez des applications alimentées par l'IA avec Firebase et OpenAI.
          </p>
        </div>
        <div className="pill-group">
          {services.map((item) => (
            <span key={item} className="pill">
              {item}
            </span>
          ))}
        </div>
      </header>

      <section className="grid">
        <article className="card wide" id="section-auth">
          <div className="card-header">
            <div>
              <p className="label">Section 2</p>
              <h2>Authentification Google + GitHub</h2>
              <p className="muted">Connexion, état utilisateur et bouton de déconnexion.</p>
            </div>
          </div>
          <AuthPanel onUserChanged={setUser} />
        </article>

        <article className="card" id="section-firestore">
          <div className="card-header">
            <div>
              <p className="label">Section 3</p>
              <h2>Firestore CRUD</h2>
              <p className="muted">Créer, lire, mettre à jour, supprimer des notes liées à l’utilisateur.</p>
            </div>
          </div>
          <FirestorePanel user={user} />
        </article>

        <article className="card" id="section-storage">
          <div className="card-header">
            <div>
              <p className="label">Section 4</p>
              <h2>Upload Storage</h2>
              <p className="muted">Téléversement avec métadonnées + URL de téléchargement.</p>
            </div>
          </div>
          <StoragePanel user={user} />
        </article>

        <article className="card wide" id="section-openai">
          <div className="card-header">
            <div>
              <p className="label">Section 6</p>
              <h2>Appel OpenAI (client → Function → OpenAI)</h2>
              <p className="muted">Clé secrète protégée côté serveur, résultat affiché côté client.</p>
            </div>
          </div>
          <OpenAISection user={user} />
        </article>
      </section>

      <section className="card" id="section-hosting">

        <ol className="checklist">
          {checklist.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  )
}

export default App
