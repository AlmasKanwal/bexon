import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Brands.css'

// SVG text logos for partners (no real images needed)
const brands = [
  'Meridian Corp', 'NexaGroup', 'Vertia', 'Solara Inc',
  'Bluebridge', 'Arcvest', 'Pinnacle', 'Stratex',
]

export default function Brands() {
  const track1Ref = useRef(null)
  const track2Ref = useRef(null)

  useEffect(() => {
    const w1 = track1Ref.current?.scrollWidth / 2 || 0
    const w2 = track2Ref.current?.scrollWidth / 2 || 0

    gsap.to(track1Ref.current, {
      x: -w1,
      duration: 28,
      ease: 'none',
      repeat: -1,
    })

    gsap.to(track2Ref.current, {
      x: w2,
      duration: 34,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  return (
    <section className="brands-section">
      <div className="brands-label">Trusted by industry leaders</div>

      <div className="brands-track-wrap">
        <div className="brands-track" ref={track1Ref}>
          {[...brands, ...brands].map((b, i) => (
            <div key={i} className="brand-item">
              <span className="brand-dot">✦</span>
              <span className="brand-name">{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="brands-track-wrap brands-track-reverse">
        <div className="brands-track" ref={track2Ref} style={{ transform: 'translateX(0)' }}>
          {[...brands.slice().reverse(), ...brands.slice().reverse()].map((b, i) => (
            <div key={i} className="brand-item brand-item-dim">
              <span className="brand-dot">✦</span>
              <span className="brand-name">{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="brands-fade-left" />
      <div className="brands-fade-right" />
    </section>
  )
}
