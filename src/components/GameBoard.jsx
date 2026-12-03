import Row from './Row.jsx';
import { evaluateGuess, MAX_GUESSES } from '../utils/evaluate.js';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, gameStatus, shake }) {
  const rows = [];

  for (let r = 0; r < MAX_GUESSES; r++) {
    if (r < pastGuesses.length) {
      const guess = pastGuesses[r];
      rows.push(<Row key={r} letters={guess} statuses={evaluateGuess(guess, solutionWord)} />);
    } else if (r === pastGuesses.length && gameStatus === 'IN_PROGRESS') {
      rows.push(<Row key={r} letters={currentGuess} shake={shake} />);
    } else {
      rows.push(<Row key={r} />);
    }
  }

  return <div className="board" aria-label="Game board">{rows}</div>;
}
