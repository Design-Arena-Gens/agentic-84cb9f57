import { useState, useEffect } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [targetNumber, setTargetNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');
  const [maxNumber, setMaxNumber] = useState(100);

  useEffect(() => {
    startNewGame();
    const savedHighScore = localStorage.getItem('numberGameHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  const startNewGame = () => {
    let max;
    switch (difficulty) {
      case 'easy':
        max = 50;
        break;
      case 'medium':
        max = 100;
        break;
      case 'hard':
        max = 500;
        break;
      default:
        max = 100;
    }
    setMaxNumber(max);
    setTargetNumber(Math.floor(Math.random() * max) + 1);
    setGuess('');
    setMessage(`Guess a number between 1 and ${max}`);
    setAttempts(0);
    setGameOver(false);
  };

  const handleGuess = (e) => {
    e.preventDefault();

    if (gameOver) return;

    const guessNum = parseInt(guess);

    if (isNaN(guessNum) || guessNum < 1 || guessNum > maxNumber) {
      setMessage(`Please enter a valid number between 1 and ${maxNumber}`);
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNum === targetNumber) {
      setMessage(`🎉 Correct! You won in ${newAttempts} attempts!`);
      setGameOver(true);

      if (!highScore || newAttempts < highScore) {
        setHighScore(newAttempts);
        localStorage.setItem('numberGameHighScore', newAttempts.toString());
      }
    } else if (guessNum < targetNumber) {
      const diff = targetNumber - guessNum;
      if (diff <= 5) {
        setMessage('🔥 Too low, but very close!');
      } else if (diff <= 10) {
        setMessage('📈 Too low, getting warmer!');
      } else {
        setMessage('❄️ Too low!');
      }
    } else {
      const diff = guessNum - targetNumber;
      if (diff <= 5) {
        setMessage('🔥 Too high, but very close!');
      } else if (diff <= 10) {
        setMessage('📉 Too high, getting warmer!');
      } else {
        setMessage('❄️ Too high!');
      }
    }

    setGuess('');
  };

  const changeDifficulty = (newDifficulty) => {
    setDifficulty(newDifficulty);
    setTimeout(() => {
      startNewGame();
    }, 0);
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Number Guessing Game</title>
        <meta name="description" content="A fun number guessing game" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>🎯 Number Guessing Game</h1>

        <div className={styles.difficultySelector}>
          <button
            className={`${styles.difficultyBtn} ${difficulty === 'easy' ? styles.active : ''}`}
            onClick={() => changeDifficulty('easy')}
          >
            Easy (1-50)
          </button>
          <button
            className={`${styles.difficultyBtn} ${difficulty === 'medium' ? styles.active : ''}`}
            onClick={() => changeDifficulty('medium')}
          >
            Medium (1-100)
          </button>
          <button
            className={`${styles.difficultyBtn} ${difficulty === 'hard' ? styles.active : ''}`}
            onClick={() => changeDifficulty('hard')}
          >
            Hard (1-500)
          </button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Attempts:</span>
            <span className={styles.statValue}>{attempts}</span>
          </div>
          {highScore && (
            <div className={styles.stat}>
              <span className={styles.statLabel}>Best Score:</span>
              <span className={styles.statValue}>{highScore}</span>
            </div>
          )}
        </div>

        <div className={styles.messageBox}>
          <p className={styles.message}>{message}</p>
        </div>

        {!gameOver ? (
          <form onSubmit={handleGuess} className={styles.form}>
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              className={styles.input}
              placeholder="Enter your guess"
              autoFocus
              min="1"
              max={maxNumber}
            />
            <button type="submit" className={styles.button}>
              Guess
            </button>
          </form>
        ) : (
          <button onClick={startNewGame} className={styles.button}>
            Play Again
          </button>
        )}
      </main>
    </div>
  );
}
