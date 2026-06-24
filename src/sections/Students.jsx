/* src/sections/Students.jsx */
import React from 'react'
import './Students.css'

/*
  ── HOW TO ADD YOUR STUDENTS ──────────────────────────────────
  Add objects to the STUDENTS array below.
  Each student has:
    - name        : string
    - placement   : string  (e.g. "Placed in TCS Digital")
    - testimonial : string  (their quote)
    - photo       : string  (path in /public/, e.g. "/students/rahul.jpg")
    - course      : string  (which course they took)
    - featured    : boolean (true = highlighted card with orange bg, like middle card in image)
  ──────────────────────────────────────────────────────────────
*/

const STUDENTS = [
  {
    name: 'Venkatesh Nidumukkala',
    course: 'Artificial Intelligence',
    testimonial: 'I highly recommend Roshni and Invent Technologies for Python, SQL, and AI/ML training. Her teaching approach is practical, easy to understand, and focused on real-world applications. The training significantly improved my technical skills and confidence. Thank you, Roshni, for your guidance and support throughout my learning journey.',
    photo: '/students/venk.jpg',
    featured: false,
  },
  {
    name: 'Sara Vishwakarma',
    course: 'Data Science',
    testimonial: 'The training at Invent Technologies gave me excellent support. My mentor personally guided me through every challenge, helped me to prepare for interviews through Mock Interviews. Also Invent Technologies helped me to Optimize my Linkedin and helped with my Resume Building. Thanks to the valuable mentorship and motivation, Now i am able to give every Interview with confidence.',
    photo: '/students/sara.jpg',
    featured: true,
  },
  {
    name: 'Annas Furquan Pasha',
    course: 'Cyber Security with AI',
    testimonial: 'Invent Technologies has been very impactful. Earlier I was hesitant, but with the guidance and motivation from my mentor I gained confidence and noticed real positive changes in myself, they made every topic very simple although i was new to Cyber Security but still they made me not to loose my confidence and now i am living in canada for my dream job.',
    photo: '/students/Annas.jpg',
    featured: false,
  },
]

function EmptyState() {
  return (
    <div className="students__empty">
      <div className="students__empty-icon">👥</div>
      <h3 className="students__empty-title">Student Success Stories Coming Soon</h3>
      <p className="students__empty-desc">
        Add your students' profiles to the <code>STUDENTS</code> array
        inside <code>src/sections/Students.jsx</code>.
      </p>
    </div>
  )
}

export default function Students() {


  return (
    <section className="students" id="students">
      <div className="container">

        <div className="students__header reveal">
          <p className="section-label">Candidate Reviews</p>
          <h2 className="section-title">Our Trainees, Our Pride</h2>
          <p className="section-sub">
            Real learners, real results. Here's what our community has built and achieved.
          </p>
        </div>

        {STUDENTS.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="students__grid">
            {STUDENTS.map((s, i) => (
              <div
  key={s.name}
  className={`student-card reveal reveal-delay-${(i % 3) + 1} ${s.featured ? 'student-card--featured' : ''}`}
>
                {/* Photo */}
                <div className="student-card__photo-wrap">
                  <img
                    src={s.photo}
                    alt={s.name}
                    className="student-card__photo"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <div className="student-card__photo-fallback" style={{ display: 'none' }}>
                    {s.name.charAt(0)}
                  </div>
                </div>

                {/* Name & placement */}
                <div className="student-card__identity">
                  <h3 className="student-card__name">{s.name}</h3>
                  {/* <p className="student-card__placement">{s.placement}</p> */}
                </div>

                {/* Quote mark */}
                <div className="student-card__quote-icon">"</div>

                {/* Testimonial */}
                <p className="student-card__testimonial">{s.testimonial}</p>

                {/* Course tag */}
                <span className="student-card__course">{s.course}</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}