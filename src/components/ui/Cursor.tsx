'use client'

import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse   = useRef({ x: 0, y: 0 })
  const ring    = useRef({ x: 0, y: 0 })
  const rafRef  = useRef<number>(0)
  const hovering = useRef(false)

  useEffect(() => {
    // Only on devices with fine pointer (desktop)
    if (!window.matchMedia('(pointer: fine)').matches) return

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onEnter = () => { hovering.current = true }
    const onLeave = () => { hovering.current = false }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="button"], select').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    const loop = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`
        if (hovering.current) {
          ringRef.current.style.width  = '52px'
          ringRef.current.style.height = '52px'
          ringRef.current.style.borderColor = 'rgba(0,255,178,0.6)'
        } else {
          ringRef.current.style.width  = '36px'
          ringRef.current.style.height = '36px'
          ringRef.current.style.borderColor = 'rgba(108,71,255,0.5)'
        }
      }
      if (dotRef.current) {
        dotRef.current.style.background = hovering.current ? '#00FFB2' : '#6C47FF'
        dotRef.current.style.transform += hovering.current
          ? ' scale(1.5)'
          : ' scale(1)'
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          width: 10, height: 10,
          borderRadius: '50%',
          background: '#6C47FF',
          transition: 'background 0.2s',
          willChange: 'transform',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block"
        style={{
          width: 36, height: 36,
          borderRadius: '50%',
          border: '1.5px solid rgba(108,71,255,0.5)',
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
          willChange: 'transform',
        }}
      />
    </>
  )
}
