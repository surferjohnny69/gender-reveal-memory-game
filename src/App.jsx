import React, { useMemo, useRef, useState } from 'react'
import MemoryGame from './game/MemoryGame.jsx'
import Modal from './components/Modal.jsx'
import { celebrate } from './components/Confetti.js'

const REVEAL_HEADLINE = import.meta.env.VITE_REVEAL_HEADLINE || "It's a Baby Girl!"
const REVEAL_SUBTEXT = import.meta.env.VITE_REVEAL_SUBTEXT || "Finish the game to find out the gender."
const REVEAL_COLOR = import.meta.env.VITE_REVEAL_COLOR || "#7c3aed" // violet

export default function App(){
  const [won, setWon] = useState(false)
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const timerRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [pairs, setPairs] = useState(6) // difficulty: number of pairs
  const [resetKey, setResetKey] = useState(0) // forces fresh board on restart

  const revealColors = useMemo(() => {
    // If the headline includes Boy/Girl, tint accordingly; else use provided color.
    const text = REVEAL_HEADLINE.toLowerCase()
    if(text.includes("boy")) return ["#60a5fa", "#38bdf8", "#93c5fd"]
    if(text.includes("girl")) return ["#f472b6", "#fb7185", "#f9a8d4"]
    return [REVEAL_COLOR, "#22d3ee", "#a78bfa"]
  }, [])

  const onWin = () => {
    setWon(true)
    stopTimer()
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      // Respect reduced motion: don't fire confetti.
    } else {
      celebrate(revealColors)
    }
  }

  const resetAll = () => {
    setWon(false)
    setMoves(0)
    setTime(0)
    setStarted(false)
    setResetKey(k => k + 1)
  }

  const startTimer = () => {
    if(timerRef.current) return
    timerRef.current = setInterval(() => setTime(t => t + 1), 1000)
  }

  const stopTimer = () => {
    if(timerRef.current){
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div className="title">Baby Reveal Memory Game</div>
        <div className="revealBanner" aria-hidden="true">
          <span className="badge">Reveal Armed</span>
          <span className="subtle">Win to unlock the surprise 🎁</span>
        </div>
      </header>

      <section className="panel" role="region" aria-label="Game">
        <p className="instructions">
          Flip the cards to find all the matching pairs. When you match them all, the surprise will be revealed!
          You can use your mouse or the keyboard (<span className="kbd">Tab</span> to focus, <span className="kbd">Enter</span>/<span className="kbd">Space</span> to flip).
        </p>

        <div className="controls" role="toolbar" aria-label="Game controls">
          <label>
            <span className="subtle" style={{marginRight: 8}}>Difficulty:</span>
            <select
              className="select"
              value={pairs}
              onChange={e => setPairs(parseInt(e.target.value))}
              aria-label="Select difficulty"
              disabled={started && !won}
            >
              <option value={6}>Easy (6 pairs)</option>
              <option value={8}>Medium (8 pairs)</option>
              <option value={10}>Challenging (10 pairs)</option>
            </select>
          </label>
          <button onClick={() => { resetAll(); }} aria-label="Restart game">Restart</button>
        </div>

        <MemoryGame
          pairs={pairs}
          onFirstFlip={() => { if(!started){ setStarted(true); startTimer(); } }}
          onMove={() => setMoves(m => m + 1)}
          onWin={onWin}
          key={`${pairs}-${resetKey}`} // only reset on difficulty change or explicit restart
        />

        <div className="statusbar" aria-live="polite">
          <div>Moves: <strong>{moves}</strong></div>
          <div>Time: <strong>{Math.floor(time/60)}:{String(time%60).padStart(2,'0')}</strong></div>
        </div>
      </section>

      <p className="footer">
        Tip: Press <span className="kbd">R</span> to restart anytime.
      </p>

      <Modal open={won} onClose={() => { resetAll(); }}>
        <h2 style={{color: revealColors[0]}}>{REVEAL_HEADLINE}</h2>
        <p className="subtle" style={{marginBottom: 10}}>{REVEAL_SUBTEXT}</p>
        <span className="pill">🎉 Congratulations!</span>
        <div style={{marginTop: 16, display: 'flex', gap: 10, justifyContent: 'center'}}>
          <button onClick={() => { resetAll(); }} aria-label="Play again">Play again</button>
        </div>
      </Modal>
    </div>
  )
}
