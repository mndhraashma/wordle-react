import { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import Modal from './components/Modal.jsx';
import { randomWord } from './utils/words.js';
import { getKeyStatuses, WORD_LENGTH, MAX_GUESSES } from './utils/evaluate.js';

export default function App() {
  // ---- Centralized game state ----
  const [solutionWord, setSolutionWord] = useState(() => randomWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS'); // 'IN_PROGRESS' | 'WON' | 'LOST'

  // ---- UI-only state ----
  const [message, setMessage] = useState('');
  const [shake, setShake] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const flash = useCallback((text) => {
    setMessage(text);
    setShake(true);
  }, []);

  // Clear toast + shake after a moment.
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => {
      setMessage('');
      setShake(false);
    }, 1400);
    return () => clearTimeout(id);
  }, [message]);

  // Show the end-of-game modal after the last tile flip finishes.
  useEffect(() => {
    if (gameStatus === 'IN_PROGRESS') return;
    const id = setTimeout(() => setShowModal(true), 1500);
    return () => clearTimeout(id);
  }, [gameStatus]);

  // ---- Input handler (shared by physical and on-screen keyboards) ----
  const handleKey = useCallback(
    (rawKey) => {
      if (gameStatus !== 'IN_PROGRESS') return; // halt input after win/loss

      const key = rawKey.toUpperCase();

      if (key === 'ENTER') {
        if (currentGuess.length < WORD_LENGTH) {
          flash('Not enough letters');
          return;
        }
        const updated = [...pastGuesses, currentGuess];
        setPastGuesses(updated);
        setCurrentGuess('');

        if (currentGuess === solutionWord) setGameStatus('WON');
        else if (updated.length === MAX_GUESSES) setGameStatus('LOST');
        return;
      }

      if (key === 'BACKSPACE') {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord, flash]
  );

  // Physical keyboard listener. Re-subscribes when handleKey changes; cleanup prevents leaks.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter' || e.key === 'Backspace' || /^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const resetGame = () => {
    setSolutionWord(randomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setShowModal(false);
    setMessage('');
  };

  const keyStatuses = getKeyStatuses(pastGuesses, solutionWord);

  return (
    <main className="app">
      <header>
        <h1>Wordle</h1>
        <p className="sub">Guess the five-letter word in six tries.</p>
      </header>

      <div className="toast-slot">{message && <div className="toast">{message}</div>}</div>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
        shake={shake}
      />

      <Keyboard keyStatuses={keyStatuses} onKey={handleKey} />

      {showModal && gameStatus === 'WON' && (
        <Modal title="You got it!" onPlayAgain={resetGame}>
          <p>
            Solved in {pastGuesses.length} {pastGuesses.length === 1 ? 'guess' : 'guesses'}.
          </p>
        </Modal>
      )}

      {showModal && gameStatus === 'LOST' && (
        <Modal title="Game over" onPlayAgain={resetGame}>
          <p>The word was</p>
          <p className="solution">{solutionWord}</p>
        </Modal>
      )}
    </main>
  );
}
