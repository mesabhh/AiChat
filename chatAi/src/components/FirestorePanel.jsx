import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase'

function FirestorePanel({ user }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const notesRef = useMemo(() => collection(db, 'notes'), [])

  useEffect(() => {
    const constraints = [orderBy('createdAt', 'desc')]
    if (user?.uid) {
      constraints.unshift(where('uid', '==', user.uid))
    }
    const q = query(notesRef, ...constraints)
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
        setNotes(rows)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsub
  }, [notesRef, user?.uid])

  const resetForm = () => {
    setTitle('')
    setContent('')
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await addDoc(notesRef, {
        title: title || 'Sans titre',
        content: content || 'Contenu vide',
        uid: user?.uid || 'anon',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      resetForm()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleUpdate = async (note) => {
    const newContent = window.prompt('Nouveau contenu', note.content || '')
    if (newContent === null) return
    try {
      await updateDoc(doc(db, 'notes', note.id), {
        content: newContent,
        updatedAt: serverTimestamp(),
      })
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'notes', id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="panel">
      <form className="stack" onSubmit={handleCreate}>
        <div className="input-row">
          <label>
            Titre
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ma note" />
          </label>
          <label>
            Contenu
            <input value={content} onChange={(e) => setContent(e.target.value)} placeholder="Du texte…" />
          </label>
          <button className="primary" type="submit" disabled={!user && !title && !content}>
            Ajouter une note
          </button>
        </div>
        <p className="muted">Les notes sont filtrées par uid quand vous êtes connecté.</p>
      </form>

      {loading ? (
        <p className="muted">Chargement des notes…</p>
      ) : notes.length === 0 ? (
        <p>Aucune note. Créez-en une !</p>
      ) : (
        <ul className="list">
          {notes.map((note) => (
            <li key={note.id} className="list-item">
              <div>
                <p className="title">{note.title}</p>
                <p className="muted">{note.content}</p>
                <p className="caption">uid : {note.uid}</p>
              </div>
              <div className="item-actions">
                <button className="ghost" type="button" onClick={() => handleUpdate(note)}>
                  Modifier
                </button>
                <button className="ghost danger" type="button" onClick={() => handleDelete(note.id)}>
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="error">{error}</p>}

      <ul className="notes">
        <li>Collection <code>notes</code> structurée avec uid pour le scoping par utilisateur.</li>
        <li>serverTimestamp pour createdAt/updatedAt.</li>
        <li>Règle de sécurité recommandée : les utilisateurs ne lisent/écrivent que leurs notes.</li>
      </ul>
    </div>
  )
}

export default FirestorePanel
