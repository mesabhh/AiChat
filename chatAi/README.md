# AI Chat Studio – Firebase + OpenAI

Projet Vite/React prêt pour la démonstration vidéo de l’examen final : Auth Google & GitHub, CRUD Firestore, upload Storage, App Check (reCAPTCHA v3), appel OpenAI via Cloud Function et Hosting.

## Prérequis

- Node 18+
- Compte Firebase avec un projet configuré (Auth, Firestore, Storage, App Check, Functions, Hosting)
- Clé OpenAI stockée dans la config Firebase Functions (process.env.OPENAI_API_KEY)

## Installation

```bash
npm install
```

## Configuration (.env.local)

Créez un fichier `.env.local` à la racine :

```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxx
VITE_FIREBASE_APP_ID=1:xxx:web:xxx
VITE_RECAPTCHA_SITE_KEY=cle_publique_recaptcha_v3
VITE_FUNCTIONS_REGION=us-central1
VITE_OPENAI_FUNCTION_URL=https://us-central1-xxx.cloudfunctions.net/callOpenAI # optionnel (utile si émulateur)
```

Activez App Check (reCAPTCHA v3) dans la console Firebase et récupérez la clé publique pour `VITE_RECAPTCHA_SITE_KEY`.

## Lancer en local

```bash
npm run dev
```

## Fonctions Cloud (exemple OpenAI)

`cloud-functions/openai-function.js` contient une fonction HTTPS à déployer. Installez côté functions :

```bash
cd cloud-functions
npm install
firebase deploy --only functions:callOpenAI
```

Définissez la clé : `firebase functions:config:set openai.key="sk-..."`

## Firestore – règles suggérées

```
rules_version = '2';
service cloud.firestore {
	match /databases/{database}/documents {
		match /notes/{id} {
			allow read, update, delete: if request.auth != null && request.auth.uid == resource.data.uid;
			allow create: if request.auth != null && request.auth.uid == request.resource.data.uid;
		}
	}
}
```

## Hosting

```bash
npm run build
firebase deploy --only hosting
```

## Sections pour la vidéo

- Intro + push
- Auth Google/GitHub + push
- Firestore CRUD + push
- Storage upload + push
- App Check + push
- OpenAI (Function + client) + push
- Hosting + push
- Démo finale + outro

Les scripts de narration/code prêts à copier sont dans `video-scripts/`.
