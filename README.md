# Invent Technologies Website

A clean, animated React website for Invent Technologies IT Training Institute.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173 in your browser
```

## 📁 Folder Structure

```
invent-technologies/
├── public/
│   ├── logo.jpg          ← Put your Invent Technologies logo here
│   ├── profile.jpg       ← Put your profile photo here
│   └── students/         ← Put student photos here (optional folder)
│       └── student1.jpg
│
├── src/
│   ├── hooks/
│   │   └── useReveal.js  ← Scroll animation hook (no changes needed)
│   │
│   ├── components/
│   │   ├── Navbar.jsx / .css   ← Top navigation bar
│   │   └── Footer.jsx / .css   ← Site footer
│   │
│   ├── sections/
│   │   ├── Hero.jsx / .css     ← Landing hero with animated heading
│   │   ├── Courses.jsx / .css  ← Course cards grid
│   │   ├── Mission.jsx / .css  ← Mission statement & pillars
│   │   ├── About.jsx / .css    ← Founder profile & vision
│   │   ├── Students.jsx / .css ← Student testimonials (add your data here)
│   │   └── Contact.jsx / .css  ← Contact form & info
│   │
│   ├── App.jsx           ← Root component (imports all sections)
│   ├── main.jsx          ← React entry point
│   └── index.css         ← Global CSS variables & utility classes
│
├── index.html
├── vite.config.js
└── package.json
```

---

## ✏️ How to Customize Content

### 1. Add Your Logo & Profile Photo
Place your files in the `public/` folder:
- Logo → `public/logo.jpg`
- Profile photo → `public/profile.jpg`

### 2. Update Your Personal Info
Open `src/sections/About.jsx` and update these constants at the top:
```js
const FOUNDER_NAME = 'Your Name Here'
const FOUNDER_ROLE = 'Founder & Lead Mentor · Invent Technologies'
const FOUNDER_DESCRIPTION = `Your bio here...`
const FOUNDER_VISION = `Your vision statement here...`
const FOUNDER_STATS = [
  { value: '5+', label: 'Years Experience' },
  // ...
]
```

### 3. Add Student Testimonials
Open `src/sections/Students.jsx` and add to the `STUDENTS` array:
```js
const STUDENTS = [
  {
    name: 'Rahul Sharma',
    course: 'Artificial Intelligence',
    batch: 'Batch 2024',
    testimonial: 'Invent Technologies completely transformed my career...',
    photo: '/students/rahul.jpg',   // place photo in public/students/
    placement: 'Data Analyst @ TCS',
    rating: 5,
  },
  // Add more students...
]
```

### 4. Update Contact Details
Open `src/sections/Contact.jsx` and update the `CONTACT_INFO` array.

### 5. Hero Stats
Open `src/sections/Hero.jsx` and update the stats array near the bottom of the JSX.

---

## 🎨 Colors & Theming
All colors are CSS variables in `src/index.css`:
```css
--orange: #E8602C;   /* primary accent */
--navy:   #2E3440;   /* dark background / headings */
--bg:     #EDEAE5;   /* page background */
```
Change these to retheme the entire site instantly.

---

## 📬 Connect the Contact Form
The form currently logs to console. To make it send real emails:

**Option A — Formspree (free, easiest)**
1. Sign up at https://formspree.io
2. Create a form and get your endpoint URL
3. In `Contact.jsx`, replace the `handleSubmit` function:
```js
const handleSubmit = async (e) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setSent(true)
}
```

---

## 🏗️ Build for Production
```bash
npm run build
# Output in /dist folder — upload to Vercel, Netlify, or any hosting
```

**Deploy in one command (Vercel):**
```bash
npx vercel
```
