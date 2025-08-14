# Friendr+ Starter (ultra simple)

Ce starter est pensé pour **débutant** : un serveur Node/Express qui sert le front (Vite/React) + Socket.io pour un chat temps réel de démonstration + une route `/health`.

## Démarrer en local (Mac)
1) Installe Node.js (>=18) depuis https://nodejs.org/
2) Dézippe ce dossier, ouvre le dans le Terminal :
   ```bash
   cd friendr-plus-starter
   npm install
   npm run dev:web    # onglet 1 — lance l'interface (Vite)
   npm run dev:server # onglet 2 — lance l'API + Socket.io
   ```
3) Ouvre http://localhost:5173

> Le serveur écoute sur http://localhost:5174 (configurable via `.env`).

## Déploiement rapide (Railway)
1) Crée un compte sur https://railway.app/
2) Pousse ce dossier sur GitHub (bouton + / New Repository, puis `git init`, `git add .`, `git commit -m "init"`, `git branch -M main`, `git remote add origin ...`, `git push -u origin main`).
3) Sur Railway : **New Project → Deploy from GitHub** → choisis le repo.
4) Dans le service "server", configure les variables (Settings → Variables) :
   - `PORT=8080`
   - `CORS_ORIGIN` = l’URL du front (ou la même URL si tu sers le front via le serveur)
   - (optionnel) `APP_URL`
5) Build/Start (Service → Settings) :
   - Build: `npm run build`
   - Start: `npm run start`
6) Ouvre l’URL Railway → tu devrais voir la page d’accueil.

> Pour la base et Stripe, ce starter ne fait qu’un **mock**. Tu pourras brancher Postgres + Stripe plus tard.

## Structure
```
friendr-plus-starter/
  package.json        # scripts pour monorepo
  .env.example
  server/
    index.js
    package.json
  web/
    index.html
    src/
      main.jsx
      App.jsx
    package.json
    vite.config.js
```

## Notes
- WebSocket (Socket.io) fonctionne en local et en prod (Railway/Render).
- Le front est servi séparément en dev (Vite) mais en prod tu peux
  soit laisser Railway servir le front statique via le serveur (prévu),
  soit déployer le front en service distinct.
