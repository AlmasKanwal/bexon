import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: 'Bexon fundamentally changed how we approach market expansion. Their strategic clarity and execution support helped us double revenue within 18 months. An exceptional team in every sense.',
    name: 'Sarah Mitchell',
    role: 'CEO, Nexus Financial Group',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&fit=crop&crop=faces',
    company: 'Nexus Financial',
  },
  {
    quote: "The team's depth of expertise across digital transformation and ESG is unmatched. They're not just consultants — they're genuine partners in growth who stay accountable to results.",
    name: 'James Okafor',
    role: 'Managing Director, Verde Sustainability',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&fit=crop&crop=faces',
    company: 'Verde Sustainability',
  },
  {
    quote: 'Working with Bexon on our customer experience overhaul delivered a 40% increase in NPS within the first quarter alone. Exceptional work, exceptional people, exceptional outcomes.',
    name: 'Priya Sharma',
    role: 'Chief Operating Officer, Apex Retail Group',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80&fit=crop&crop=faces',
    company: 'Apex Retail Group',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const cardRef = useRef(null)
  const sectionRef = useRef(null)
  const intervalRef = useRef(null)

  const goTo = (idx) => {
    gsap.to(cardRef.current, {
      opacity: 0,
      y: 24,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        setActive(idx)
        gsap.fromTo(cardRef.current,
          { opacity: 0, y: -24 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
        )
      },
    })
  }

  const startInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setActive(prev => {
        const next = (prev + 1) % testimonials.length
        goTo(next)
        return prev
      })
    }, 5500)
  }

  useEffect(() => {
    startInterval()
    return () => clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.testi-left > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )
      gsap.fromTo('.testi-right',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const t = testimonials[active]

  return (
    <section className="testimonials-section section-py" ref={sectionRef}>
      <div className="testi-bg-orb" />
      <div className="container testi-layout">
        {/* Left */}
        <div className="testi-left">
          <div className="tag">Testimonials</div>
          <h2 className="section-title">What Clients <em>Say</em></h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from the leaders who've experienced the Bexon difference firsthand.
          </p>

          {/* Dot Nav */}
          <div className="testi-nav">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testi-dot ${i === active ? 'active' : ''}`}
                onClick={() => { goTo(i); startInterval() }}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="testi-counter">
            <span className="tc-active">{String(active + 1).padStart(2, '0')}</span>
            <span className="tc-sep">/</span>
            <span className="tc-total">{String(testimonials.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Card */}
        <div className="testi-right" ref={cardRef}>
          <div className="testi-card">
            <div className="testi-quote-mark">"</div>
            <p className="testi-quote">{t.quote}</p>
            <div className="testi-divider" />
            <div className="testi-author">
              <img src={t.avatar} alt={t.name} className="testi-avatar" />
              <div className="testi-info">
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
              <div className="testi-stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
