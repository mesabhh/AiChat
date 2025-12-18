import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, githubProvider, googleProvider } from '../firebase'

const providers = [
  { key: 'google', label: 'Continuer avec Google', provider: googleProvider, icon: '🔐' },
  { key: 'github', label: 'Continuer avec GitHub', provider: githubProvider, icon: '💻' },
]

function AuthPanel({ onUserChanged }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (current) => {
      setUser(current)
      setLoading(false)
      setError('')
      if (onUserChanged) onUserChanged(current)
    })
    return unsubscribe
  }, [onUserChanged])

  const handleSignIn = async (provider) => {
    setError('')
    try {
      await signInWithPopup(auth, provider)
    } catch (err) {
      const isPopupBlocked = err?.code === 'auth/popup-blocked'
      setError(
        isPopupBlocked
          ? "Popup bloquée par le navigateur. Autorisez-la ou utilisez une fenêtre normale."
          : err.message,
      )
    }
  }

  const handleLogout = async () => {
    setError('')
    await signOut(auth)
  }

  return (
    <div className="panel">
      <div className="actions">
        {providers.map(({ key, label, provider, icon }) => (
          <button key={key} className="primary" onClick={() => handleSignIn(provider)} disabled={loading}>
            <span className="icon" aria-hidden>
              {icon}
            </span>
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="muted">Chargement de l’état de connexion…</p>
      ) : user ? (
        <div className="user-card">
          <img src={user.photoURL || 'https://placehold.co/64x64'} alt={user.displayName || 'avatar'} />
          <div>
            <p className="label">Connecté</p>
            <p className="title">{user.displayName || 'Utilisateur'}</p>
            <p className="muted">{user.email}</p>
          </div>
          <button className="ghost" onClick={handleLogout}>
            Se déconnecter
          </button>
        </div>
      ) : (
        <p className="muted">Connectez-vous pour lier vos données Firestore et Storage.</p>
      )}

      {error && <p className="error">{error}</p>}

      <ul className="notes">
        <li>GoogleAuthProvider &amp; GithubAuthProvider via Firebase Auth.</li>
        <li>onAuthStateChanged pour synchroniser l’UI.</li>
        <li>Se déconnecter nettoie l’état local.</li>
      </ul>
    </div>
  )
}

export default AuthPanel
