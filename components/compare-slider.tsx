'use client'

import { useCallback, useRef, useState } from 'react'
import { track } from '@/lib/analytics'

interface CompareSliderProps {
  antes: string
  depois: string
  alt: string
  className?: string
}

/** Comparador antes/depois: arraste (mouse ou dedo) ou use as setas do teclado. */
export default function CompareSlider({ antes, depois, alt, className = '' }: CompareSliderProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const [arrastando, setArrastando] = useState(false)
  const usou = useRef(false)
  const registrar = () => {
    if (usou.current) return
    usou.current = true
    track('comparar_antes_depois', { peca: alt })
  }

  const mover = useCallback((clientX: number) => {
    const r = boxRef.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  return (
    <div
      ref={boxRef}
      className={`relative select-none touch-none overflow-hidden cursor-ew-resize ${className}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        setArrastando(true)
        registrar()
        mover(e.clientX)
      }}
      onPointerMove={(e) => arrastando && mover(e.clientX)}
      onPointerUp={() => setArrastando(false)}
      onPointerCancel={() => setArrastando(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={depois} alt={`${alt} — após restauração`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={antes}
        alt={`${alt} — antes da restauração`}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
      />
      <span className="absolute top-3 left-3 bg-red-600/85 text-white text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider pointer-events-none">
        Antes
      </span>
      <span className="absolute top-3 right-3 bg-emerald-600/85 text-white text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider pointer-events-none">
        Depois
      </span>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)] pointer-events-none" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparar antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          registrar()
          if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
          if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
        }}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-[#1E2D40] focus:outline-none focus:ring-2 focus:ring-[#C4973A]"
        style={{ left: `${pos}%` }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  )
}
