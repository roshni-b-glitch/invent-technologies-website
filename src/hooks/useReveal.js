// src/hooks/useReveal.js
// Attaches IntersectionObserver to add 'visible' class when elements enter viewport.
// Usage: call useReveal() once; add class="reveal" (+ optional "reveal-delay-N") to any element.

import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const targets = document.querySelectorAll('.reveal')
    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
