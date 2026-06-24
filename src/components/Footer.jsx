/* src/components/Footer.jsx */
import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <img src="/logo.jpg" alt="Invent Technologies" className="footer__logo-img" />
            <span className="footer__logo-text">
              <span className="footer__logo-name">INVENT</span>
              <span className="footer__logo-sub">Technologies</span>
            </span>
          </div>
          <p className="footer__desc">
            Transforming learners into builders — one project at a time.
            Join our community of innovators across AI, Data Science, and Web Development.
          </p>
          <div className="footer__tagline">Learn · Build · Launch</div>
        </div>

        {/* Links */}
        <div className="footer__col">
          <div className="footer__col-title">Programs</div>
          <ul>
            {['Artificial Intelligence', 'Data Science', 'Machine Learning', 'Data Analytics', 'Web Development'].map((p) => (
              <li key={p}><a href="#courses">{p}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Navigate</div>
          <ul>
            {[['Home', '#hero'], ['About', '#about'], ['Mission', '#mission'], ['Students', '#students'], ['Contact', '#contact']].map(([label, href]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Contact</div>
          <ul className="footer__contact-list">
            <li>
              <span>✉️</span>
              <a href="mailto:info.inventit@gmail.com">info.inventit@gmail.com</a>
            </li>
            <li>
              <span>📞</span>
              <a href="tel:+918349240607">+91-8349240607</a>
            </li>
            <li>
              <span>📍</span>
              <span>Indore, Madhya Pradesh</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© 2026 Invent Technologies. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
