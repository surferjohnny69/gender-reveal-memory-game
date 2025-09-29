import React from 'react'

export default function Card({ card, onFlip }){
  const { flipped, matched, symbol } = card

  const handleKey = (e) => {
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault()
      onFlip()
    }
  }

  return (
    <div className={"card" + (matched ? " matched" : "")}>
      <div
        className={"cardInner" + (flipped ? " flipped" : "")}
        role="button"
        aria-pressed={flipped}
        aria-label={flipped ? "Face up card" : "Face down card"}
        tabIndex={0}
        onClick={onFlip}
        onKeyDown={handleKey}
      >
        <div className="cardFace cardFront">
          <svg width="100%" height="100%" viewBox="0 0 300 400" aria-hidden="true">
            <defs>
              <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#0ea5e9" stopOpacity=".9"/>
                <stop offset="1" stopColor="#a78bfa" stopOpacity=".9"/>
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="300" height="400" rx="12" fill="url(#g1)"/>
            <g transform="translate(150,200)">
              <circle r="70" fill="rgba(255,255,255,.12)"/>
              <text textAnchor="middle" fontSize="42" fill="#e5e7eb" fontWeight="800">?
              </text>
            </g>
          </svg>
        </div>
        <div className="cardFace cardBack" aria-hidden={!flipped}>
          <span role="img" aria-label="icon">{symbol}</span>
        </div>
      </div>
    </div>
  )
}
