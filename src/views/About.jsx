import { useState } from 'react'
import Folder from '../components/Folder.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { CheckIcon } from '../components/Icons.jsx'
import { profile, about, skills, timeline } from '../data.js'
import { asset } from '../utils.js'

const TABS = [
  { id: 'intro', label: 'Introduction' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
]

function Intro() {
  return (
    <div className="intro">
      <div className="intro__photo">
        <Polaroid image={profile.photo} alt={profile.photoAlt} title={profile.firstName} rotate={-3} />
      </div>
      <div className="intro__text">
        <p className="intro__hi hand">{about.greeting}</p>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ul className="facts" aria-label="At a glance">
          {about.facts.map((fact) => (
            <li key={fact}>
              <CheckIcon />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Skills() {
  return (
    <ul className="skills">
      {skills.map((group) => (
        <li key={group.group} className="term">
          <div className="term__bar">
            <span className="term__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <h2 className="term__title">{group.group}</h2>
          </div>
          <ul className="term__list">
            {group.items.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

// "Sheridan College" -> "SC". Used when an entry has no logo yet.
const initials = (text) => text.match(/[A-Z]/g)?.slice(0, 2).join('') ?? ''

function Experience() {
  return (
    <ol className="notes">
      {timeline.map((item) => (
        <li key={item.title} className="note">
          <span className="note__type">{item.type}</span>
          <div className="note__logo" aria-hidden="true">
            {item.image ? <img src={asset(item.image)} alt="" loading="lazy" /> : initials(item.place)}
          </div>
          <h2 className="note__title">{item.title}</h2>
          <p className="note__place">{item.place}</p>
          <p className="note__dates">{item.dates}</p>
          <p className="note__text">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function About() {
  const [active, setActive] = useState('intro')

  return (
    <div className="view__inner">
      <header className="view__head">
        <h1 className="view__title">About me</h1>
        <p className="view__note hand">the important stuff, and some extras too</p>
      </header>

      <Folder idBase="about" tabs={TABS} active={active} onChange={setActive} label="About sections">
        {active === 'intro' && <Intro />}
        {active === 'skills' && <Skills />}
        {active === 'experience' && <Experience />}
      </Folder>
    </div>
  )
}