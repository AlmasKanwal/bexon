import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Preloader.css'

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null)
  const counterRef = useRef(null)
  const progressRef = useRef(null)
  const textRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(preloaderRef.current, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.9,
            ease: 'power4.inOut',
            delay: 0.2,
            onComplete,
          })
        },
      })

      // Counter
      const obj = { val: 0 }
      tl.to(obj, {
        val: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate() {
          setCount(Math.round(obj.val))
          if (progressRef.current) {
            progressRef.current.style.width = `${obj.val}%`
          }
        },
      })

      // Text stagger
      const letters = textRef.current?.querySelectorAll('.pl-letter')
      if (letters?.length) {
        tl.fromTo(letters,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: 'power3.out' },
          0.3
        )
      }
    }, preloaderRef)

    return () => ctx.revert()
  }, [onComplete])

  return (
    <div className="preloader" ref={preloaderRef}>
      <div className="pl-bg-grid" />
      <div className="pl-orb pl-orb-1" />
      <div className="pl-orb pl-orb-2" />

      <div className="pl-inner">
        <div className="pl-brand" ref={textRef}>
          {'BEXON'.split('').map((l, i) => (
            <span key={i} className="pl-letter">{l}</span>
          ))}
        </div>
        <div className="pl-tagline">Corporate Excellence</div>

        <div className="pl-progress-wrap">
          <div className="pl-progress-bar">
            <div className="pl-progress-fill" ref={progressRef} />
          </div>
          <div className="pl-counter" ref={counterRef}>
            <span>{count}</span>%
          </div>
        </div>
      </div>
    </div>
  )
}
