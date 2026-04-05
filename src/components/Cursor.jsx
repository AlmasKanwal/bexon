import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Cursor.css'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let isHovering = false

    // Track mouse
    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'none' })
    }

    // Smooth ring follow via RAF
    let rafId
    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      ringX = lerp(ringX, mouseX, 0.12)
      ringY = lerp(ringY, mouseY, 0.12)
      gsap.set(ring, { x: ringX, y: ringY })
      rafId = requestAnimationFrame(tick)
    }
    tick()

    // Hover states
    const onEnterLink = (e) => {
      isHovering = true
      gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.35, ease: 'power3.out' })
      gsap.to(dot, { scale: 0, duration: 0.25, ease: 'power3.out' })

      const el = e.currentTarget
      const text = el.dataset.cursor
      if (text && label) {
        label.textContent = text
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' })
      }
    }

    const onLeaveLink = () => {
      isHovering = false
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' })
      gsap.to(dot, { scale: 1, duration: 0.3, ease: 'power3.out' })
      if (label) {
        gsap.to(label, { opacity: 0, scale: 0.7, duration: 0.2 })
      }
    }

    const onEnterButton = () => {
      gsap.to(ring, { scale: 2.2, borderColor: 'var(--clr-accent)', duration: 0.3, ease: 'power3.out' })
      gsap.to(dot, { backgroundColor: 'var(--clr-accent)', scale: 1.4, duration: 0.3 })
    }

    const onEnterImage = () => {
      gsap.to(ring, { scale: 3, opacity: 0.3, duration: 0.4, ease: 'power3.out' })
      gsap.to(dot, { scale: 0, duration: 0.25 })
    }

    // Attach listeners
    const links = document.querySelectorAll('a, button')
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta')
    const images = document.querySelectorAll('.pi-img-wrap, .about-img-wrap, .process-aside-img')

    links.forEach(el => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })
    buttons.forEach(el => {
      el.addEventListener('mouseenter', onEnterButton)
      el.addEventListener('mouseleave', onLeaveLink)
    })
    images.forEach(el => {
      el.addEventListener('mouseenter', onEnterImage)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    window.addEventListener('mousemove', onMove)

    // Hide on leave / show on enter window
    const onLeaveWindow = () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
    const onEnterWindow = () => gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
    document.addEventListener('mouseleave', onLeaveWindow)
    document.addEventListener('mouseenter', onEnterWindow)

    // Click pulse
    const onClick = () => {
      gsap.fromTo(ring,
        { scale: isHovering ? 1.8 : 1 },
        { scale: isHovering ? 2.4 : 1.6, duration: 0.15, ease: 'power2.out',
          yoyo: true, repeat: 1 }
      )
    }
    window.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      document.removeEventListener('mouseleave', onLeaveWindow)
      document.removeEventListener('mouseenter', onEnterWindow)
      links.forEach(el => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-label" ref={labelRef} />
      </div>
    </>
  )
}
