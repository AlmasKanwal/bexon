import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    title: 'Discovery & Research',
    desc: 'We deep-dive into your business, market landscape, and customer insights to uncover growth opportunities others miss.',
  },
  {
    num: '02',
    title: 'Strategy Formulation',
    desc: 'Our experts craft a tailored roadmap with clear milestones, resource allocation, and measurable KPIs aligned to your goals.',
  },
  {
    num: '03',
    title: 'Execution & Launch',
    desc: 'Cross-functional teams execute the strategy with surgical precision, maintaining agility to adapt and iterate in real time.',
  },
  {
    num: '04',
    title: 'Measure & Optimise',
    desc: 'Continuous performance tracking and data-driven iteration ensure your strategy compounds over time for sustained growth.',
  },
]

export default function Process() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scrub line fill
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.process-steps',
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: 1.2,
          }
        }
      )

      // Header
      gsap.fromTo('.process-header > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-header',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Steps
      gsap.fromTo('.process-step',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.14, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-steps',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Aside
      gsap.fromTo('.process-aside',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-layout',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Aside image
      gsap.fromTo('.process-aside-img',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.1,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: '.process-aside',
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="process-section section-py" ref={sectionRef}>
      <div className="container">
        <div className="process-header">
          <div className="tag">Our Process</div>
          <div className="process-head-row">
            <h2 className="section-title">How We <em>Work</em></h2>
            <p className="section-subtitle">
              A proven four-stage methodology refined over 15 years and 850+ engagements — built for clarity and results.
            </p>
          </div>
        </div>

        <div className="process-layout">
          {/* Sticky Aside */}
          <div className="process-aside">
            <div className="process-aside-img">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80&fit=crop"
                alt="Bexon team strategy session"
              />
              <div className="pai-overlay" />
            </div>
            <div className="process-aside-card">
              <div className="pac-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div>
                <div className="pac-title">Guaranteed Results</div>
                <div className="pac-sub">Or we keep working — at no extra cost</div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="process-steps">
            <div className="process-line-track">
              <div className="process-line-fill" ref={lineRef} />
            </div>
            {steps.map((s, i) => (
              <div key={i} className="process-step">
                <div className="ps-dot">
                  <span>{s.num}</span>
                </div>
                <div className="ps-content">
                  <h3 className="ps-title">{s.title}</h3>
                  <p className="ps-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
