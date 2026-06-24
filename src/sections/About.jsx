/* src/sections/About.jsx */
import React from 'react'
import './About.css'

/*
  ── HOW TO ADD / EDIT TEAM MEMBERS ────────────────────────────
  Add objects to the TEAM array.
  - photo : place image in /public/team/ e.g. /public/team/roshni.jpg
  - featured : true = large card (use for yourself / founder)
  ──────────────────────────────────────────────────────────────
*/

const TEAM = [
  {
    name: 'Roshni Barua',
    role: 'Founder & Lead Mentor',
    tag: 'AI/ML Engineer',
    photo: '/us.jpg',       // already in your /public/
    featured: true,
    vision: 'To bridge the gap between learning and innovation by helping learners build products, not just projects.',
  },
      {
    name: 'Roshni Barua',
    role: 'Lead & AI/ML Engineer',
    tag: 'Founder',
    photo: '/team/member7.jpg',
    featured: false,
    vision: null,
  },
    {
    name: 'Divya Attarde',
    role: 'Software Engineer',
    tag: 'Developer',
    photo: '/team/member5.jpg',
    featured: false,
    vision: null,
  },
  {
    name: 'Palak Sindal',
    role: 'Python Full Stack',
    tag: 'Developer',
    photo: '/team/member2.jpg',  // place photo in /public/team/
    featured: false,
    vision: null,
  },
  {
    name: 'Prakhar Attarde',
    role: 'Software Engineer',
    tag: 'Developer',
    photo: '/team/member6.jpg',  // place photo in /public/team/
    featured: false,
    vision: null,
  },
  {
    name: 'Sneha Patil',
    role: 'Mern Stack',
    tag: 'Developer',
    photo: '/team/member3.jpg',
    featured: false,
    vision: null,
  },
    {
    name: 'Sameer Khatri',
    role: 'Software Engineer',
    tag: 'Developer',
    photo: '/team/member8.jpg',  // place photo in /public/team/
    featured: false,
    vision: null,
  },
  {
    name: 'Varsha Bijore',
    role: 'Data Analyst & Client Relations',
    tag: 'Data Analyst',
    photo: '/team/member4.jpg',
    featured: false,
    vision: null,
  },
      {
    name: 'Kratik Modi',
    role: 'Business Development Executive',
    tag: 'Client Relations',
    photo: '/team/member9.jpg',  // place photo in /public/team/
    featured: false,
    vision: null,
  },
]

const FOUNDER = TEAM.find((m) => m.featured)
const REST    = TEAM.filter((m) => !m.featured)

function TeamCard({ member }) {
  return (
    <div className="team-card">
      <div className="team-card__img-wrap">
        <img
          src={member.photo}
          alt={member.name}
          className="team-card__img"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div className="team-card__fallback" style={{ display: 'none' }}>
          {member.name.charAt(0)}
        </div>
        <div className="team-card__overlay">
          <span className="team-card__tag">{member.tag}</span>
        </div>
      </div>
      <div className="team-card__info">
        <div className="team-card__name">{member.name}</div>
        <div className="team-card__role">{member.role}</div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        {/* ── Section header ── */}
        <div className="about__header reveal">
        
          <h2 className="section-title">The People Behind Invent Technologies</h2>
        </div>


        {/* ── Founder row (image left, text right — your existing style) ── */}
        {FOUNDER && (
          <div className="about__inner reveal">
            <div className="about__photo-col">
              <div className="about__photo-frame">
                <img
                  src={FOUNDER.photo}
                  alt={FOUNDER.name}
                  className="about__photo"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div className="about__photo-placeholder" style={{ display: 'none' }}>
                  <span>👤</span>
                </div>
              </div>

            </div>

            <div className="about__text-col">
              <h2 className="section-title reveal-delay-1">{FOUNDER.name}</h2>
              <p className="about__role reveal-delay-2">{FOUNDER.role} · Invent Technologies</p>
              <p className="about__desc reveal-delay-2">
                {/* ← Replace this paragraph with your real bio */}
                Roshni Barua is the Founder and Lead Mentor of Invent Technologies,
                 dedicated to making quality technology education accessible, practical,
                  and industry-focused. What started as a personal vision has grown into a 
                  passionate team committed to helping students and professionals build real-world skills and confidence. 
                  Through hands-on learning, mentorship, and industry-driven training, Roshni and her team work to bridge the gap
                 between academic education and professional success.
              </p>
              {FOUNDER.vision && (
                <div className="about__vision reveal-delay-3">
                  <div className="about__vision-label">
                    <span className="about__vision-icon">💡</span> Our Vision
                  </div>
                  <p className="about__vision-text">{FOUNDER.vision}</p>
                </div>
              )}
              <div className="about__stats reveal-delay-4">
                {[
                  { value: '2+',   label: 'Years Experience' },
                  { value: '100+', label: 'Learners Mentored' },
                  { value: '10+',  label: 'Projects Delivered' },
                ].map((s) => (
                  <div key={s.label} className="about__stat">
                    <span className="about__stat-value">{s.value}</span>
                    <span className="about__stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Team grid ── */}
        {REST.length > 0 && (
          <>
            <div className="about__team-header reveal">
              <p className="section-label">Our Team</p>
              <h3 className="about__team-title">The Experts Who Guide You</h3>
            </div>
            <div className="about__team-grid">
              {REST.map((m, i) => (
                <div key={m.name} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                  <TeamCard member={m} />
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  )
}





























//new-------------------------------------

// /* src/sections/About.jsx */
// import React from 'react'
// import './About.css'

// /*
//   ── HOW TO CUSTOMIZE ──────────────────────────────────────────
//   1. Replace "/profile.jpg" with your actual photo file placed in /public/
//   2. Update FOUNDER_NAME, FOUNDER_ROLE, FOUNDER_DESCRIPTION, FOUNDER_VISION
//   3. Update FOUNDER_STATS with real numbers
//   ──────────────────────────────────────────────────────────────
// */

// const FOUNDER_NAME = 'Roshni Barua'
// const FOUNDER_ROLE = 'Founder & Lead Mentor · Invent Technologies'
// const FOUNDER_DESCRIPTION = `
//   Roshni Barua is the Founder of Invent Technologies, 
//   an AI Engineer and IT Trainer passionate about empowering 
//   students and professionals with industry-relevant technology 
//   skills. With expertise in Artificial Intelligence, Machine Learning, Data Science, Data Analytics, Python, and Web Development, 
//   she focuses on bridging the gap between academic learning and real-world industry requirements. Through Invent Technologies, she helps learners build practical projects, develop job-ready skills, and transform innovative ideas into impactful technology solutions. Her mission is to make quality tech education accessible, hands-on, and career-focused for aspiring professionals worldwide.
// `
// const FOUNDER_VISION = `
//   I started Invent Technologies with a simple belief: quality tech education should not be expensive or limited to a few. My vision is to help students gain real-world skills that go beyond certificates and classroom projects. I want every learner to have the opportunity to build industry-ready products, work on practical solutions, and develop the confidence needed to thrive in the technology industry. Through affordable, hands-on, and career-focused training, I aim to contribute to a future where talent can compete, innovate, and lead on a global scale.
// `

// const FOUNDER_STATS = [
//   { value: '5+', label: 'Years Experience' },
//   { value: '200+', label: 'Learners Mentored' },
//   { value: '10+', label: 'Projects Delivered' },
// ]

// export default function About() {
//   return (
//     <section className="about" id="about">
//       <div className="container about__inner">

//         {/* Photo column */}
//         <div className="about__photo-col reveal">
//           <div className="about__photo-frame">
//             {/*
//               Replace "/profile.jpg" with your actual image path.
//               Place the image in the /public/ folder.
//             */}
//             <img
//               src="/profile.jpg"
//               alt={FOUNDER_NAME}
//               className="about__photo"
//               onError={(e) => {
//                 // Fallback placeholder if image not found
//                 e.target.style.display = 'none'
//                 e.target.nextSibling.style.display = 'flex'
//               }}
//             />
//             {/* Placeholder shown when image is missing */}
//             <div className="about__photo-placeholder" style={{ display: 'none' }}>
//               <span>👤</span>
//               <p>Add your photo to<br/><code>/public/profile.jpg</code></p>
//             </div>
//           </div>

//           {/* Floating badge */}
//           <div className="about__badge">
//             <span className="about__badge-icon">🎓</span>
//             <div>
//               <div className="about__badge-title">Certified Expert</div>
//               <div className="about__badge-sub">AI &amp; Data Science</div>
//             </div>
//           </div>
//         </div>

//         {/* Text column */}
//         <div className="about__text-col">
//           <p className="section-label reveal">Meet the Founder</p>
//           <h2 className="section-title reveal reveal-delay-1">{FOUNDER_NAME}</h2>
//           <p className="about__role reveal reveal-delay-2">{FOUNDER_ROLE}</p>

//           <p className="about__desc reveal reveal-delay-2">{FOUNDER_DESCRIPTION.trim()}</p>

//           {/* Vision block */}
//           <div className="about__vision reveal reveal-delay-3">
//             <div className="about__vision-label">
//               <span className="about__vision-icon">💡</span> My Vision
//             </div>
//             <p className="about__vision-text">{FOUNDER_VISION.trim()}</p>
//           </div>

//           {/* Stats */}
//           <div className="about__stats reveal reveal-delay-4">
//             {FOUNDER_STATS.map((s) => (
//               <div key={s.label} className="about__stat">
//                 <span className="about__stat-value">{s.value}</span>
//                 <span className="about__stat-label">{s.label}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   )
// }
