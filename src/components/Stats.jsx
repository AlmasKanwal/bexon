import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Stats.css'

gsap.registerPlugin(ScrollTrigger)

const statsData = [
  { end: 850, suffix: '+', label: 'Projects Completed', desc: 'Across 40+ industries worldwide' },
  { end: 15, suffix: '+', label: 'Years of Experience', desc: 'Consistent excellence since 2009' },
  { end: 120, suffix: '+', label: 'Expert Consultants', desc: 'Specialists across 12 disciplines' },
  { end: 99, suffix: '%', label: 'Client Retention Rate', desc: 'Our work speaks for itself' },
]

function Counter({ end, suffix, triggered }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!triggered) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val: end,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => setVal(Math.round(obj.val)),
    })
  }, [triggered, end])

  return <>{val}{suffix}</>
}

export default function Stats() {
  const sectionRef = useRef(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => setTriggered(true),
        onLeaveBack: () => setTriggered(false),
      })

      gsap.fromTo('.stats-inner > *',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      )

      // Stat items
      gsap.fromTo('.stat-item',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="stats-section section-py" ref={sectionRef}>
      <div className="stats-orb" />
      <div className="container">
        <div className="stats-inner">
          <div className="tag">Our Numbers</div>
          <h2 className="section-title">
            Proven Results That <em>Speak</em>
          </h2>
        </div>

        <div className="stats-grid">
          {statsData.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-big">
                <Counter end={s.end} suffix={s.suffix} triggered={triggered} />
              </div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
