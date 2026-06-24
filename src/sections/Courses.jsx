/* src/sections/Courses.jsx */
import React from 'react'
import './Courses.css'

/* ── Replace icon strings with SVG paths or emoji as you like ── */
const COURSES = [
  {
    icon: '🤖',
    title: 'Artificial Intelligence',
    tag: 'Most Popular',
    tagColor: 'orange',
    duration: '4 Months',
    level: 'Beginner → Advanced',
    highlights: [
      'Neural Networks & Deep Learning',
      'NLP & Computer Vision',
      'AI Model Deployment',
      'Real-world AI Projects',
    ],
    desc:
      'Build intelligent systems from scratch. Learn how to design, train, and deploy AI models that solve real-world problems.',
  },
  {
    icon: '📊',
    title: 'Data Science',
    tag: 'In Demand',
    tagColor: 'navy',
    duration: '3 Months',
    level: 'Beginner → Intermediate',
    highlights: [
      'Python for Data Science',
      'Statistical Analysis',
      'Data Visualization',
      'Predictive Modelling',
    ],
    desc:
      'Turn raw data into actionable insights. Master the tools and techniques used by data scientists at top companies.',
  },
  {
    icon: '🧠',
    title: 'Machine Learning',
    tag: 'Advanced',
    tagColor: 'navy',
    duration: '3 Months',
    level: 'Intermediate → Advanced',
    highlights: [
      'Supervised & Unsupervised ML',
      'Model Optimization',
      'Feature Engineering',
      'ML Pipelines & MLOps',
    ],
    desc:
      'Go beyond theory. Build production-grade ML pipelines and understand the math that makes algorithms work.',
  },
  {
    icon: '📈',
    title: 'Data Analytics',
    tag: 'Quick Start',
    tagColor: 'orange',
    duration: '2 Months',
    level: 'Beginner Friendly',
    highlights: [
      'Excel & SQL Mastery',
      'Power BI / Tableau',
      'Business Intelligence',
      'Dashboard Building',
    ],
    desc:
      'Perfect for professionals who want to make data-driven decisions. No prior coding experience required.',
  },
  {
    icon: '🌐',
    title: 'Web Development',
    tag: 'Full Stack',
    tagColor: 'navy',
    duration: '4 Months',
    level: 'Beginner → Full Stack',
    highlights: [
      'HTML, CSS, JavaScript',
      'React & Node.js',
      'REST APIs & Databases',
      'Deploy Real Products',
    ],
    desc:
      'From static sites to dynamic full-stack applications — build, ship, and scale real products on the web.',
  },
]

export default function Courses() {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <div className="courses__header reveal">
          <p className="section-label">What We Teach</p>
          <h2 className="section-title">Programs Built for the Future</h2>
          <p className="section-sub">
            Every program is crafted to give you hands-on experience and a portfolio
            of real projects — not just theory.
          </p>
        </div>

        <div className="courses__grid">
          {COURSES.map((course, i) => (
            <div
              key={course.title}
              className={`course-card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className="course-card__top">
                <div className="course-card__icon">{course.icon}</div>
                <span className={`course-card__tag course-card__tag--${course.tagColor}`}>
                  {course.tag}
                </span>
              </div>

              <h3 className="course-card__title">{course.title}</h3>
              <p className="course-card__desc">{course.desc}</p>

              <ul className="course-card__highlights">
                {course.highlights.map((h) => (
                  <li key={h}>
                    <span className="course-card__check">✓</span> {h}
                  </li>
                ))}
              </ul>

              <div className="course-card__meta">
                <span>⏱ {course.duration}</span>
                <span>📶 {course.level}</span>
              </div>

              <a href="#contact" className="course-card__btn">
                Enroll Now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
