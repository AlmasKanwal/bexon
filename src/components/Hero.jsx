import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const marqueeItems = [
  'Business Strategy', '✦', 'Brand Identity', '✦',
  'Digital Growth', '✦', 'Market Research', '✦',
  'Corporate Excellence', '✦', 'Innovation Hub', '✦',
]

export default function Hero() {
  const heroRef = useRef(null)
  const marqueeRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.95 })

      tl.fromTo('.hero-tag-wrap',
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
      )

      const words = document.querySelectorAll('.hero-word')
      tl.fromTo(words,
        { y: '110%', rotateX: -20 },
        { y: '0%', rotateX: 0, stagger: 0.07, duration: 1, ease: 'power4.out' },
        '-=0.3'
      )

      tl.fromTo(['.hero-sub', '.hero-btns'],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )

      tl.fromTo('.hero-stat',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' },
        '-=0.5'
      )

      tl.fromTo('.stat-divider',
        { scaleY: 0 },
        { scaleY: 1, duration: 0.5, ease: 'power3.out' },
        '-=0.9'
      )

      tl.fromTo(imgRef.current,
        { clipPath: 'inset(100% 0 0 0)', scale: 1.08 },
        { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.3, ease: 'power4.out' },
        0.2
      )

      tl.fromTo(['.hero-badge', '.hero-exp-chip', '.hero-award-chip'],
        { scale: 0.7, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: 'back.out(1.6)' },
        '-=0.6'
      )

      tl.fromTo('.hero-scroll-hint',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.2'
      )

      // Scroll-driven animations
      gsap.to('.hero-content', {
        y: 100, opacity: 0, ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top', end: '55% top', scrub: 1.8,
        }
      })

      gsap.to(imgRef.current, {
        yPercent: -18, ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top', end: 'bottom top', scrub: 1.2,
        }
      })

      gsap.to('.hero-badge', {
        y: 30, ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top', end: 'bottom top', scrub: 1.5,
        }
      })

      gsap.to('.hero-exp-chip', {
        y: -20, ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top', end: 'bottom top', scrub: 2,
        }
      })

      // Marquee
      const marqueeEl = marqueeRef.current
      if (marqueeEl) {
        const totalWidth = marqueeEl.scrollWidth / 2
        gsap.to(marqueeEl, { x: -totalWidth, duration: 32, ease: 'none', repeat: -1 })
      }
    }, heroRef)

    // Mouse parallax on orbs
    const handleMouse = (e) => {
      const xR = (e.clientX / window.innerWidth - 0.5) * 2
      const yR = (e.clientY / window.innerHeight - 0.5) * 2
      gsap.to('.hero-orb-1', { x: xR * 30, y: yR * 20, duration: 2, ease: 'power2.out' })
      gsap.to('.hero-orb-2', { x: xR * -20, y: yR * -15, duration: 2.5, ease: 'power2.out' })
    }
    window.addEventListener('mousemove', handleMouse)

    return () => {
      ctx.revert()
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hero-grid" />
      <div className="hero-vignette" />

      <div className="container hero-layout">
        {/* Left */}
        <div className="hero-content">
          <div className="hero-tag-wrap">
            <div className="tag">Recognized for Excellence</div>
          </div>

          <h1 className="hero-heading">
            {[
              { text: 'Driving', accent: false },
              { text: 'Excellence', accent: false },
              { text: 'Through', accent: false },
              { text: 'Evolution', accent: true },
            ].map((w, i) => (
              <span key={i} className="hero-word-wrap">
                <span className={`hero-word${w.accent ? ' hero-word--accent' : ''}`}>{w.text}</span>
              </span>
            ))}
          </h1>

          <p className="hero-sub">
            We partner with forward-thinking businesses to craft strategies that unlock
            sustainable growth, elevate brand presence, and deliver measurable results
            across every touchpoint.
          </p>

          <div className="hero-btns">
            <Link to="/contact" className="btn-primary">
              <span>Start a Project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link to="/portfolio" className="btn-outline">
              <span className="play-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              </span>
              <span>View Our Work</span>
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-divider" />
            {[
              { num: '850+', label: 'Projects Done' },
              { num: '15+', label: 'Years Experience' },
              { num: '99%', label: 'Client Retention' },
            ].map((s, i) => (
              <div key={i} className="hero-stat">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="hero-visual">
          <div className="hero-img-wrap" ref={imgRef}>
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=960&q=85&fit=crop"
              alt="Bexon Corporate Team"
            />
            <div className="hero-img-overlay" />
            <div className="hero-img-stripe" />
          </div>

          <div className="hero-badge">
            <div className="badge-ring">
              <svg viewBox="0 0 120 120" width="120" height="120">
                <defs>
                  <path id="badge-circle" d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" fill="none"/>
                </defs>
                <text fontSize="10" fontFamily="Syne, sans-serif" fontWeight="700" letterSpacing="3.8" fill="#d4a843">
                  <textPath href="#badge-circle">BEXON • EXCELLENCE • TRUST •&nbsp;</textPath>
                </text>
              </svg>
            </div>
            <div className="badge-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4a843" strokeWidth="1.5">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
          </div>

          <div className="hero-exp-chip">
            <span className="chip-num">15</span>
            <div className="chip-text">
              <div className="chip-label">Years of</div>
              <div className="chip-sub">Excellence</div>
            </div>
          </div>

          <div className="hero-award-chip">
            <div className="award-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a843" strokeWidth="2">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
            </div>
            <div>
              <div className="award-title">Top Firm 2024</div>
              <div className="award-sub">Forbes Consulting</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>

      {/* Marquee */}
      <div className="hero-marquee-wrap">
        <div className="hero-marquee" ref={marqueeRef}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={`marquee-item${item === '✦' ? ' marquee-star' : ''}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
