import { useState } from 'react'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { storage } from '../firebase'

function StoragePanel({ user }) {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState('')
  const [error, setError] = useState('')

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return
    setUploading(true)
    setError('')
    setDownloadUrl('')

    const path = `uploads/${user?.uid || 'anonymous'}/${Date.now()}-${file.name}`
    const storageRef = ref(storage, path)

    try {
      const snapshot = await uploadBytes(storageRef, file, {
        contentType: file.type,
        customMetadata: { uploader: user?.uid || 'anonymous' },
      })
      const url = await getDownloadURL(snapshot.ref)
      setDownloadUrl(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="panel">
      <form className="stack" onSubmit={handleUpload}>
        <label className="file-picker">
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <span>{file ? file.name : 'Choisir un fichier'}</span>
        </label>
        <button className="primary" type="submit" disabled={!file || uploading}>
          {uploading ? 'Téléversement…' : 'Envoyer vers Storage'}
        </button>
      </form>

      {downloadUrl && (
        <p className="success">
          Fichier prêt :
          <a href={downloadUrl} target="_blank" rel="noreferrer">
            Ouvrir
          </a>
        </p>
      )}
      {error && <p className="error">{error}</p>}

      <ul className="notes">
        <li>Chemin : uploads/{'{uid}'}/timestamp-nom.ext</li>
        <li>Métadonnées : contentType + customMetadata.uploader</li>
        <li>URL récupérée avec getDownloadURL pour la démo.</li>
      </ul>
    </div>
  )
}

export default StoragePanel
