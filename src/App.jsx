/* src/App.jsx */
import React from 'react'
import useReveal from './hooks/useReveal'

import Navbar  from './components/Navbar'
import Footer  from './components/Footer'

import Hero     from './sections/Hero'
import Courses  from './sections/Courses'
import Mission  from './sections/Mission'
import About    from './sections/About'
import Students from './sections/Students'
import Contact  from './sections/Contact'

export default function App() {
  // Activate scroll-reveal animations globally
  useReveal()

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Courses />
        <Mission />
        <About />
        <Students />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
