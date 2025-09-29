import React, { useEffect, useMemo, useState } from 'react'
import Card from './card.jsx'

const BASE_EMOJIS = ['👶','🍼','🧸','🎈','🧁','🎁','🧷','🍼','🐣','🍼','🧦','🧼','🛁','🧃','🧩','🧸','🎀','👟','🍼','🧸']
// We'll de-duplicate later; list is just a pool of cute icons.

function shuffle(arr){
  const a = [...arr]
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function hasAdjacentEqual(arr){
  for(let i=1;i<arr.length;i++){
    if(arr[i] === arr[i-1]) return true
  }
  return false
}

function arrangeNonAdjacent(symbols){
  // symbols: unique icons, each used twice
  const count = symbols.length
  const targetLen = count * 2

  // 1) Try constructive greedy placement with retries
  const maxGreedyAttempts = 100
  for(let attempt=0; attempt<maxGreedyAttempts; attempt++){
    const remaining = new Map(symbols.map(s => [s, 2]))
    const out = []
    let prev = null
    for(let i=0;i<targetLen;i++){
      const choices = symbols.filter(s => remaining.get(s) > 0 && s !== prev)
      if(choices.length === 0){
        // fail this attempt; restart
        break
      }
      const pick = choices[Math.floor(Math.random()*choices.length)]
      out.push(pick)
      remaining.set(pick, remaining.get(pick) - 1)
      prev = pick
    }
    if(out.length === targetLen){
      return out
    }
  }

  // 2) Fallback: rejection sampling shuffles
  const pool = [...symbols, ...symbols]
  for(let attempt=0; attempt<400; attempt++){
    const arr = shuffle(pool)
    if(!hasAdjacentEqual(arr)) return arr
  }

  // 3) Last resort: simple local repair pass
  let arr = shuffle(pool)
  for(let i=1;i<arr.length;i++){
    if(arr[i] === arr[i-1]){
      // find a position to swap with that won't create adjacency
      let j = i+1
      while(j < arr.length && (
        arr[j] === arr[i] ||
        arr[j-1] === arr[i] ||
        (j+1 < arr.length && arr[j+1] === arr[i]) ||
        (i+1 < arr.length && arr[j] === arr[i+1])
      )){
        j++
      }
      if(j >= arr.length) j = 0
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
  }
  return arr
}

export default function MemoryGame({ pairs = 6, onFirstFlip, onMove, onWin }){
  const [cards, setCards] = useState([])
  const [first, setFirst] = useState(null) // index
  const [second, setSecond] = useState(null) // index
  const [busy, setBusy] = useState(false)
  const [matchedCount, setMatchedCount] = useState(0)

  const deck = useMemo(() => {
    const unique = Array.from(new Set(BASE_EMOJIS)).slice(0, Math.max(2, Math.min(10, pairs)))
    const arranged = arrangeNonAdjacent(unique)
    return arranged.map((symbol, i) => ({
      id: i + '-' + symbol,
      symbol,
      flipped: false,
      matched: false,
    }))
  }, [pairs])

  useEffect(() => {
    setCards(deck)
    setFirst(null); setSecond(null); setBusy(false); setMatchedCount(0)
    const onKey = (e) => {
      if(e.key.toLowerCase() === 'r'){
        setCards(deck)
        setFirst(null); setSecond(null); setBusy(false); setMatchedCount(0)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [deck])

  useEffect(() => {
    if(matchedCount > 0 && matchedCount === cards.length){
      onWin?.()
    }
  }, [matchedCount, cards.length, onWin])

  const handleFlip = (idx) => {
    if(busy) return
    const c = cards[idx]
    if(!c || c.flipped || c.matched) return

    onFirstFlip?.()

    const next = cards.map((card, i) => i === idx ? { ...card, flipped: true } : card)
    setCards(next)

    if(first === null){
      setFirst(idx)
    } else if(second === null){
      setSecond(idx)
      setBusy(true)
      onMove?.()
      const a = next[first]
      const b = next[idx]
      if(a.symbol === b.symbol){
        // match!
        setTimeout(() => {
          const withMatch = next.map((card, i) =>
            i === first || i === idx ? { ...card, matched: true } : card
          )
          setCards(withMatch)
          setFirst(null); setSecond(null); setBusy(false)
          setMatchedCount(m => m + 2)
        }, 300)
      } else {
        // no match
        setTimeout(() => {
          const flippedBack = next.map((card, i) =>
            i === first || i === idx ? { ...card, flipped: false } : card
          )
          setCards(flippedBack)
          setFirst(null); setSecond(null); setBusy(false)
        }, 700)
      }
    }
  }

  return (
    <div className="grid" role="grid" aria-label="Memory board">
      {cards.map((card, i) => (
        <Card
          key={card.id}
          card={card}
          onFlip={() => handleFlip(i)}
          tabIndex={0}
        />
      ))}
    </div>
  )
}
