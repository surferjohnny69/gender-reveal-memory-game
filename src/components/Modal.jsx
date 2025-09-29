import React, { useEffect } from 'react'

export default function Modal({ open, onClose, children }){
  useEffect(() => {
    const onKey = (e) => {
      if(e.key === 'Escape' && open){
        onClose?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if(!open) return null

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-label="Reveal">
      <div className="modal">
        {children}
      </div>
    </div>
  )
}
