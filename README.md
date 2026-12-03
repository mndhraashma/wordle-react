# Wordle Clone (React + Vite)

## Run
```
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Structure
- `src/App.jsx` – central state (solutionWord, currentGuess, pastGuesses, gameStatus), input handling, keydown listener
- `src/components/` – GameBoard, Row, Tile, Keyboard, Modal
- `src/utils/evaluate.js` – tile scoring (handles duplicate letters) + keyboard colour syncing
- `src/utils/words.js` – solution word list
- `src/styles.css` – `.correct` (green), `.present` (yellow), `.absent` (gray) classes for tiles and keys
