# Math Quest

Math Quest est un mini jeu de calcul mental.
Le projet propose plusieurs rythmes de jeu, une interface responsive, des animations sobres avec Motion et une architecture modulaire pensée pour évoluer proprement.

## Stack

- Vite
- React 19
- JavaScript
- Motion
- CSS global via `src/styles.css`
- Web Audio API pour les sons synthétiques
- `localStorage` pour la persistance du meilleur score et de la préférence sonore

## Installation

### Prérequis

- Node.js 20 ou plus recent recommande
- npm

### Lancer le projet

```bash
npm install
npm run dev
```

L'application sera accessible en local via l'URL affichee par Vite.

## Scripts

- `npm run dev` : lance le serveur de developpement
- `npm run build` : cree le build de production
- `npm run preview` : previsualise le build localement
- `npm run lint` : verifie la qualite du code avec ESLint

## Modes de jeu

### `classic`

- Mode equilibre
- 3 vies
- Pas de chrono global
- Pas de chrono par question
- Addition, soustraction, multiplication, division exacte

### `timed`

- Mode rythme rapide
- 3 vies
- Chrono global
- Questions generees sous pression
- Addition, soustraction, multiplication, division exacte

### `survival`

- Mode survie
- 1 vie
- Chrono par question
- Le moindre faux pas compte
- Addition, soustraction, multiplication, division exacte

### `kids`

- Mode progression douce
- 5 vies
- Pas de chrono
- Operandes plus simples
- Addition, soustraction, multiplication

## Structure du projet

```text
src/
  components/
    AnimatedBackground.jsx
    AppShell.jsx
    GameBoard.jsx
    GameOverCard.jsx
    ModeSelector.jsx
    QuestionCard.jsx
    ScorePanel.jsx
    SoundToggle.jsx
  data/
    gameModes.js
  hooks/
    useGameEngine.js
    useHighScore.js
    useSound.js
  utils/
    gameHelpers.js
    questionGenerator.js
  App.jsx
  main.jsx
  styles.css
```

### Organisation

- `components` : composants UI et orchestration legere
- `hooks` : logique metier, persistance et audio
- `data` : definition statique des modes de jeu
- `utils` : helpers purs et generation de questions

## Prochaines ameliorations possibles

- Ajouter un ecran de pause
- Enrichir les retours visuels et les transitions de progression
- Ajouter des statistiques de session plus detaillees
- Introduire de nouveaux modes ou des niveaux de difficulte configurables
- Ajouter des tests unitaires sur les helpers, la generation de questions et les hooks metier
- Affiner l'accessibilite clavier et les annonces pour lecteurs d'ecran

## Verifications utiles

```bash
npm run lint
npm run build
```
