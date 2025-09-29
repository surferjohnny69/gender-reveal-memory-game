import confetti from 'canvas-confetti'

export function celebrate(colors = ['#22d3ee', '#a78bfa', '#f472b6']){
  if (typeof window === 'undefined') return

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const end = Date.now() + 800
  ;(function frame(){
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    })
    if (Date.now() < end) {
      requestAnimationFrame(frame)
    } else {
      // Final pop
      confetti({
        particleCount: 120,
        spread: 70,
        startVelocity: 45,
        scalar: 0.9,
        origin: { y: 0.6 },
        colors,
      })
    }
  })()
}
