import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Portfolio.css'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'Nexus Financial Group',
    cat: 'Business Strategy',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80&fit=crop',
    size: 'large',
  },
  {
    title: 'Verde Sustainability',
    cat: 'ESG Consulting',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&q=80&fit=crop',
    size: 'small',
  },
  {
    title: 'Apex Retail Group',
    cat: 'CX Solutions',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80&fit=crop',
    size: 'small',
  },
  {
    title: 'Meridian Healthcare',
    cat: 'Digital Transformation',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&q=80&fit=crop',
    size: 'large',
  },
]

export default function Portfolio() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo('.portfolio-header > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-header',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Items stagger with scale
      gsap.fromTo('.portfolio-item',
        { y: 70, opacity: 0, scale: 0.96 },
        {
          y: 0, opacity: 1, scale: 1,
          stagger: { amount: 0.4 },
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="portfolio-section section-py" ref={sectionRef}>
      <div className="container">
        <div className="portfolio-header">
          <div className="ph-left">
            <div className="tag">Our Portfolio</div>
            <h2 className="section-title" style={{ marginTop: '16px' }}>
              Selected <em>Works</em>
            </h2>
          </div>
          <div className="ph-right">
            <p className="section-subtitle">
              A snapshot of the transformations we've delivered across industries and continents.
            </p>
            <Link to="/portfolio" className="btn-outline" style={{ marginTop: '20px' }}>
              <span>View All Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>
        </div>

        <div className="portfolio-grid">
          {projects.map((p, i) => (
            <Link to="/portfolio" key={i} className={`portfolio-item pi-${p.size}`}>
              <div className="pi-img-wrap">
                <img src={p.img} alt={p.title} />
                <div className="pi-overlay">
                  <div className="pi-overlay-inner">
                    <span className="pi-overlay-cat">{p.cat}</span>
                    <h3 className="pi-overlay-title">{p.title}</h3>
                  </div>
                  <div className="pi-arrow">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="pi-meta">
                <span className="pi-cat">{p.cat}</span>
                <span className="pi-year">{p.year}</span>
              </div>
              <h3 className="pi-title">{p.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
