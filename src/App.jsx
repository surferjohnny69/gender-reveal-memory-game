import React, { useEffect, useMemo, useRef, useState } from 'react'
import MemoryGame from './game/MemoryGame.jsx'
import Modal from './components/Modal.jsx'
import { celebrate } from './components/Confetti.js'

const REVEAL_HEADLINE = import.meta.env.VITE_REVEAL_HEADLINE || "It's a Baby Girl!"
const REVEAL_SUBTEXT = import.meta.env.VITE_REVEAL_SUBTEXT || "Finish the game to reveal the surprise."
const REVEAL_COLOR = import.meta.env.VITE_REVEAL_COLOR || "#7c3aed" // violet

export default function App(){
  // Theme: light/dark with persistence and OS default
  const [theme, setTheme] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    if(saved === 'light' || saved === 'dark') return saved
    const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  const [won, setWon] = useState(false)
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const timerRef = useRef(null)
  const [started, setStarted] = useState(false)
  const FIXED_PAIRS = 8 // lock difficulty to 8 pairs (medium)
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
        <div className="title">Memory Game</div>
        <div style={{display:'flex', alignItems:'center', gap: 10}}>
          <button
            onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            Theme: {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
          <div className="revealBanner" aria-hidden="true">
            <span className="badge">Reveal Armed</span>
            <span className="subtle">Win to unlock the surprise 🎁</span>
          </div>
        </div>
      </header>

      <section className="panel" role="region" aria-label="Game">
        <p className="instructions">
          Flip the cards to find all the matching pairs. When you match them all, the surprise will be revealed!
          You can use your mouse or the keyboard (<span className="kbd">Tab</span> to focus, <span className="kbd">Enter</span>/<span className="kbd">Space</span> to flip).
        </p>

        <div className="controls" role="toolbar" aria-label="Game controls">
          <button onClick={() => { resetAll(); }} aria-label="Restart game">Restart</button>
        </div>

        <MemoryGame
          pairs={FIXED_PAIRS}
          onFirstFlip={() => { if(!started){ setStarted(true); startTimer(); } }}
          onMove={() => setMoves(m => m + 1)}
          onWin={onWin}
          key={`${FIXED_PAIRS}-${resetKey}`} // fresh board on restart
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
