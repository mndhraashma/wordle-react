export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

/**
 * Score a guess against the solution.
 * Returns an array of 'correct' | 'present' | 'absent', one per letter.
 * Two passes so duplicate letters are handled the way real Wordle does:
 * greens claim their letters first, then yellows use whatever is left.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill('absent');
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    if (remaining[guess[i]] > 0) {
      result[i] = 'present';
      remaining[guess[i]]--;
    }
  }
  return result;
}

const RANK = { absent: 1, present: 2, correct: 3 };

/** Best known status per letter across all past guesses (for the keyboard). */
export function getKeyStatuses(pastGuesses, solution) {
  const statuses = {};
  pastGuesses.forEach((guess) => {
    evaluateGuess(guess, solution).forEach((status, i) => {
      const letter = guess[i];
      if (!statuses[letter] || RANK[status] > RANK[statuses[letter]]) {
        statuses[letter] = status;
      }
    });
  });
  return statuses;
}
