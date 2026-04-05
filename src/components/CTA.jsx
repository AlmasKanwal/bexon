import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CTA.css'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-inner > *',
        { y: 44, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.85, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Floating orb parallax
      gsap.to('.cta-orb-main', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="cta-section section-py" ref={sectionRef}>
      <div className="cta-orb-main" />
      <div className="cta-grid-bg" />

      <div className="container cta-inner">
        <div className="tag cta-tag">Ready to Grow?</div>

        <h2 className="section-title cta-heading">
          Let's Build Something <em>Remarkable</em>
        </h2>

        <p className="section-subtitle cta-sub">
          Partner with Bexon to transform your vision into measurable business impact.
          The conversation starts with a single message.
        </p>

        <div className="cta-btns">
          <Link to="/contact" className="btn-primary cta-btn-main">
            <span>Start a Conversation</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
          <a href="tel:8089091313" className="btn-outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
            <span>808-909-1313</span>
          </a>
        </div>

        {/* Trust row */}
        <div className="cta-trust">
          {[
            { icon: '✦', label: '15+ Years Experience' },
            { icon: '✦', label: '850+ Projects Delivered' },
            { icon: '✦', label: '99% Client Retention' },
          ].map((t, i) => (
            <div key={i} className="cta-trust-item">
              <span className="cti-icon">{t.icon}</span>
              <span className="cti-label">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
