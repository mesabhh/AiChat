import { initializeApp } from 'firebase/app'
import { getAuth, GithubAuthProvider, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getFunctions } from 'firebase/functions'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'

const firebaseConfig = {
  apiKey: "AIzaSyCiiTri4PvBhvotqebxh5yIcvvsnN372BI",
  authDomain: "examfinal-45bc0.firebaseapp.com",
  projectId: "examfinal-45bc0",
  storageBucket: "examfinal-45bc0.firebasestorage.app",
  messagingSenderId: "522566631306",
  appId: "1:522566631306:web:f67adc1d17f2d1d1b05273"
};

const app = initializeApp(firebaseConfig)

let appCheckInstance = null
// Test key provided by user for demo; replace with your own in .env.local
const recaptchaKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LdKjS8sAAAAAPk6--BX4C0EnilfsPmrISlenWAQ'
if (recaptchaKey) {
  appCheckInstance = initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(recaptchaKey),
    isTokenAutoRefreshEnabled: true,
  })
} else {
  console.warn('VITE_RECAPTCHA_SITE_KEY manquant, App Check est désactivé pour le moment.')
}

const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()
const githubProvider = new GithubAuthProvider()

githubProvider.setCustomParameters({ allow_signup: true })

const db = getFirestore(app)
const storage = getStorage(app)
const functions = getFunctions(app, import.meta.env.VITE_FUNCTIONS_REGION || 'us-central1')

export { app, appCheckInstance, auth, db, functions, githubProvider, googleProvider, storage }
