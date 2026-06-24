/* src/sections/Contact.jsx */
import React, { useState } from 'react'
import './Contact.css'

const CONTACT_INFO = [
  {
    icon: '✉️',
    label: 'Email Us',
    value: 'info.inventit@gmail.com',
    href: 'mailto:info.inventit@gmail.com',
  },
  {
    icon: '📞',
    label: 'Call Us',
    value: '+91-8349240607',
    href: 'tel:+918349240607',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Indore, Madhya Pradesh, India',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    try {
      const res = await fetch('https://formspree.io/f/mqeokwdz', // ← PASTE YOUR FORMSPREE URL HERE
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            phone: form.phone,
            email: form.email,
            course: form.course,
            message: form.message,
          }),
        }
      )

      if (res.ok) {
        setSent(true)
        setForm({ name: '', phone: '', email: '', course: '', message: '' })
        setTimeout(() => setSent(false), 6000)
      } else {
        setError(true)
      }
    } catch (err) {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact__inner">

        {/* Left info */}
        <div className="contact__info">
          <p className="section-label reveal">Get In Touch</p>
          <h2 className="section-title reveal reveal-delay-1" style={{ color: 'var(--white)' }}>
            Start Your Journey<br />With Us Today
          </h2>
          <p className="contact__sub reveal reveal-delay-2">
            Have questions about our programs? Want a free demo class?
            Reach out — we'd love to help you find the right path.
          </p>

          <div className="contact__cards">
            {CONTACT_INFO.map((c, i) => (
              <div key={c.label} className={`contact__card reveal reveal-delay-${i + 2}`}>
                <span className="contact__card-icon">{c.icon}</span>
                <div>
                  <div className="contact__card-label">{c.label}</div>
                  {c.href
                    ? <a href={c.href} className="contact__card-value">{c.value}</a>
                    : <div className="contact__card-value">{c.value}</div>
                  }
                </div>
              </div>
            ))}
          </div>

          <div className="contact__tagline reveal">
            <span>Learn</span>
            <span className="contact__tagline-sep">·</span>
            <span>Build</span>
            <span className="contact__tagline-sep">·</span>
            <span>Launch</span>
          </div>
        </div>

        {/* Right form */}
        <div className="contact__form-col reveal reveal-delay-2">
          <div className="contact__form-card">
            <h3 className="contact__form-title">Request Free Demo</h3>

            {/* Success message */}
            {sent && (
              <div className="contact__success">
                🎉 Thank you <strong>{form.name || 'there'}</strong>! We'll reach out to you shortly on <strong>{form.phone}</strong>.
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="contact__error">
                ⚠️ Something went wrong. Please try again or call us directly at +91-8349240607.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact__form" noValidate>
              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    id="phone" name="phone" type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="contact__field">
                <label htmlFor="course">Interested In</label>
                <select id="course" name="course" value={form.course} onChange={handleChange}>
                  <option value="">Select a program</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Data Analytics">Data Analytics</option>
                  <option value="Web Development">Web Development</option>
                </select>
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message (optional)</label>
                <textarea
                  id="message" name="message" rows="4"
                  placeholder="Any specific questions or requirements..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact__submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  )
}