import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const checkItems = [
  'Strategic business planning & advisory',
  'End-to-end digital transformation',
  'Brand identity & market positioning',
  'Performance analytics & reporting',
]

export default function About() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.to(imgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      })

      // Content reveals
      gsap.fromTo('.about-tag, .about-heading, .about-body, .about-check, .about-cta',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Image clip reveal
      gsap.fromTo('.about-img-wrap',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: '.about-img-col',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Accent overlay reveal
      gsap.fromTo('.about-accent-card',
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-img-col',
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          }
        }
      )

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="about-section section-py" ref={sectionRef}>
      <div className="container about-layout">
        {/* Image Column */}
        <div className="about-img-col">
          <div className="about-img-wrap" ref={imgRef}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=85&fit=crop"
              alt="Bexon team collaboration"
            />
            <div className="about-img-tint" />
          </div>

          {/* Accent card */}
          <div className="about-accent-card">
            <div className="aac-num">850<span>+</span></div>
            <div className="aac-label">Successful Projects</div>
            <div className="aac-divider" />
            <div className="aac-icons">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="aac-star">★</span>
              ))}
            </div>
            <div className="aac-review">5.0 Average Rating</div>
          </div>

          {/* Badge */}
          <div className="about-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <span>Trusted Since 2009</span>
          </div>
        </div>

        {/* Content Column */}
        <div className="about-content">
          <div className="tag about-tag">About Bexon</div>

          <h2 className="section-title about-heading">
            We Are a <em>Premier</em> Business<br />Consulting Firm
          </h2>

          <p className="section-subtitle about-body">
            With over 15 years of experience, Bexon has been the trusted partner for
            organisations seeking transformational growth. We combine deep industry
            expertise with innovative thinking to deliver strategies that last.
          </p>

          <ul className="about-checklist">
            {checkItems.map((item, i) => (
              <li key={i} className="about-check">
                <span className="check-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="about-cta">
            <Link to="/about" className="btn-primary">
              <span>Discover Our Story</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <div className="about-team-preview">
              <div className="team-avatars">
                {[
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80&fit=crop&crop=faces',
                ].map((src, i) => (
                  <img key={i} src={src} alt="Team member" style={{ zIndex: 3 - i }} />
                ))}
              </div>
              <div>
                <div className="team-num">50+ Experts</div>
                <div className="team-sub">across 12 disciplines</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
