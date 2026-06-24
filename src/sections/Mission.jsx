/* src/sections/Mission.jsx */
import React from 'react'
import './Mission.css'

const PILLARS = [
  {
    icon: '🎯',
    title: 'Build Real Products',
    desc: 'We don\'t stop at projects. We push you to turn your learning into actual products that solve real problems.',
  },
  {
    icon: '🤝',
    title: 'Mentor-Led Learning',
    desc: 'Industry practitioners guide you at every step — providing personalised feedback, code reviews, and career advice.',
  },
  {
    icon: '🚀',
    title: 'Launch-Ready Skills',
    desc: 'Every program ends with a deployable portfolio piece, so you walk out job-ready and builder-ready.',
  },
  {
    icon: '♾️',
    title: 'Lifelong Community',
    desc: 'Join a growing network of innovators, alumni, and collaborators who continue to grow and support each other.',
  },
]

export default function Mission() {
  return (
    <section className="mission" id="mission">
      {/* decorative accent line */}
      <div className="mission__accent" aria-hidden="true" />

      <div className="container">
        <div className="mission__hero reveal">
          <p className="section-label">Our Mission</p>
          <h2 className="section-title mission__title">
            We believe learning should<br />
            <span className="mission__highlight">create impact, not just certificates.</span>
          </h2>
          <p className="section-sub">
            At Invent Technologies, our mission is simple: help every learner transform
            their knowledge into something the world can use. We combine structured
            curriculum, real project work, and mentorship to make that possible.
          </p>
        </div>

        {/* Pillars */}
        <div className="mission__pillars">
          {PILLARS.map((p, i) => (
            <div key={p.title} className={`mission__pillar reveal reveal-delay-${i + 1}`}>
              <div className="mission__pillar-icon">{p.icon}</div>
              <div>
                <h3 className="mission__pillar-title">{p.title}</h3>
                <p className="mission__pillar-desc">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote / tagline card */}
        <div className="mission__quote reveal">
          <div className="mission__quote-bar" />
          <blockquote>
            "If you have the passion and willingness to learn — you are eligible for our program."
          </blockquote>
          <p className="mission__quote-attr">— Team Invent Technologies</p>
          <div className="mission__tagline">
            <span>Learn</span>
            <span className="mission__tagline-dot">·</span>
            <span>Build</span>
            <span className="mission__tagline-dot">·</span>
            <span>Launch</span>
          </div>
        </div>
      </div>
    </section>
  )
}
