# FIFA Manager

Application web de gestion pour une fédération de football.  
Elle permet de centraliser la gestion des championnats, clubs, joueurs et matchs, avec authentification des administrateurs.

## Fonctionnalités

- **Authentification** : inscription, connexion et déconnexion.
- **Championnats** : consulter, ajouter, modifier et afficher les détails.
- **Clubs** : gérer les équipes, logos, villes et championnats.
- **Joueurs** : gérer l’effectif, poste, âge, numéro et club.
- **Matchs** : programmer les rencontres, enregistrer scores/statuts et consulter les détails.
- **Pages** : Accueil, À propos, et page 404.

## Technologies

- React 19
- Redux + Redux Thunk
- React Router DOM v6
- CSS (styles par domaine + variables globales)
- Create React App (`react-scripts`)

## Structure du projet

```text
FIFA/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.jsx
│   ├── index.js
│   ├── Components/
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Logout.jsx
│   │   │   └── Register.jsx
│   │   ├── clubs/
│   │   │   ├── AjouterClub.jsx
│   │   │   ├── ClubDetails.jsx
│   │   │   ├── Clubs.jsx
│   │   │   └── ModifierClub.jsx
│   │   ├── common/
│   │   │   ├── Footer.jsx
│   │   │   ├── ListToolbar.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── PlayerAvatar.jsx
│   │   │   └── sortUtils.js
│   │   ├── leagues/
│   │   │   ├── AjouterLeague.jsx
│   │   │   ├── LeagueDetails.jsx
│   │   │   ├── Leagues.jsx
│   │   │   └── ModifierLeague.jsx
│   │   ├── matches/
│   │   │   ├── AjouterMatch.jsx
│   │   │   ├── MatchCard.jsx
│   │   │   ├── MatchDetails.jsx
│   │   │   ├── Matchs.jsx
│   │   │   └── ModifierMatch.jsx
│   │   └── players/
│   │       ├── AjouterPlayer.jsx
│   │       ├── ModifierPlayer.jsx
│   │       ├── PlayerDetails.jsx
│   │       └── Players.jsx
│   ├── Pages/
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── Redux/
│   │   ├── ActionsCreator.js
│   │   ├── ActionsTypes.js
│   │   ├── RootReducer.js
│   │   ├── store.js
│   │   ├── Middleware/
│   │   │   └── loggerMiddleware.jsx
│   │   └── Reducers/
│   │       ├── authReducer.js
│   │       ├── clubsReducer.js
│   │       ├── leagueReducer.js
│   │       ├── matchReducer.js
│   │       └── playersReducer.js
│   └── styles/
│       ├── auth.css
│       ├── common.css
│       ├── global.css
│       └── home.css
├── package.json
└── README.md
```

## Installation

1. Cloner le dépôt :

```bash
git clone <url-du-repo>
cd FIFA
```

2. Installer les dépendances :

```bash
npm install
```

3. Lancer l’application en développement :

```bash
npm start
```

L’application sera disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

- `npm start` : lance le serveur de développement.
- `npm run build` : génère la version de production dans `build/`.
- `npm test` : lance les tests en mode watch.
- `npm run eject` : éjecte la configuration Create React App (irréversible).

## Captures d’écran

> Ajoute tes captures dans un dossier `screenshots/` à la racine du projet, puis remplace les chemins ci-dessous.

| Page | Aperçu |
|------|--------|
| Connexion | ![Connexion](screenshots/login.png) |
| Accueil | ![Accueil](screenshots/home.png) |
| Championnats | ![Championnats](screenshots/leagues.png) |
| Clubs | ![Clubs](screenshots/clubs.png) |
| Joueurs | ![Joueurs](screenshots/players.png) |
| Matchs | ![Matchs](screenshots/matches.png) |
| À propos | ![À propos](screenshots/about.png) |

## Auteur

Projet réalisé dans le cadre du module **M204 – Développer en FrontEnd** (OFPPT).
