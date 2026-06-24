/* src/sections/Hero.jsx */
import React, { useEffect, useRef } from 'react'
import './Hero.css'

const WORDS = ['Artificial Intelligence', 'Data Science', 'Machine Learning', 'Web Development', 'Data Analytics']

export default function Hero() {
  const wordRef = useRef(null)
  const indexRef = useRef(0)

  useEffect(() => {
    let timeout
    function cycle() {
      const el = wordRef.current
      if (!el) return
      el.classList.remove('hero__word--in')
      el.classList.add('hero__word--out')
      timeout = setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % WORDS.length
        el.textContent = WORDS[indexRef.current]
        el.classList.remove('hero__word--out')
        el.classList.add('hero__word--in')
        timeout = setTimeout(cycle, 2800)
      }, 500)
    }
    timeout = setTimeout(cycle, 2800)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section className="hero" id="hero">
      {/* Animated grid background */}
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Now Enrolling 
        </div>

        <h1 className="hero__title">
          Master the Art of<br />
          <span ref={wordRef} className="hero__word hero__word--in">
            {WORDS[0]}
          </span>
        </h1>

        <p className="hero__sub">
          Invent Technologies transforms learners into builders — with hands-on,
          industry-ready programs in AI, Data Science, and Web Development.
          From zero to product-ready.
        </p>

        <div className="hero__actions">
          <a href="#courses" className="hero__btn hero__btn--primary">
            Explore Courses
          </a>
          <a href="#contact" className="hero__btn hero__btn--outline">
            Book Free Demo
          </a>
        </div>

        <div className="hero__stats">
          {[
            { value: '100+', label: 'Students Trained' },
            { value: '10+', label: 'Live Projects' },
            { value: '5+', label: 'Expert Mentors' },
          ].map((s) => (
            <div className="hero__stat" key={s.label}>
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
