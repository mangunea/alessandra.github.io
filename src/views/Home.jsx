import { useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data.js'
import Window from '../components/Window.jsx'
import MiniFolders from '../components/MiniFolders.jsx'
import { ArrowIcon } from '../components/Icons.jsx'

// Each featured folder cycles through these blues.
const TONES = ['sky', 'blue', 'deep']

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export default function Home() {
  const featured = projects.slice(0, 4)
  const trackRef = useRef(null)
  // Whether the row is scrolled all the way to the left or right.
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const update = () =>
      setEdge({
        start: track.scrollLeft < 4,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
      })

    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Move the row by one folder. direction is -1 (left) or 1 (right).
  function slide(direction) {
    const track = trackRef.current
    const card = track.querySelector('.fcard')
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="home">
      <section className="hero" aria-labelledby="home-name">
        <MiniFolders />
        <p className="hero__greeting hand">{profile.greeting}</p>
        <h1 id="home-name" className="hero__name">
          {profile.name}
        </h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {profile.status}
        </p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#/projects">
            View my projects
          </a>
          <button type="button" className="btn" onClick={scrollToContact}>
            Contact me
          </button>
        </div>
      </section>

      <section className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title" className="featured__title hand">
          check out some of my featured works!
        </h2>

        <div className="featured__controls">
          <button
            type="button"
            className="arrow-btn arrow-btn--prev"
            aria-label="Previous project"
            aria-disabled={edge.start}
            onClick={() => !edge.start && slide(-1)}
          >
            <ArrowIcon />
          </button>
          <button
            type="button"
            className="arrow-btn"
            aria-label="Next project"
            aria-disabled={edge.end}
            onClick={() => !edge.end && slide(1)}
          >
            <ArrowIcon />
          </button>
        </div>

        <ul ref={trackRef} className="carousel" aria-label="Featured projects">
          {featured.map((project, index) => (
            <li key={project.title} className="fcard" data-tone={TONES[index % TONES.length]}>
              <a className="fcard__link" href="#/projects">
                <span className="fcard__tab">{project.category}</span>
                <div className="fcard__back">
                  <div className="fcard__paper">
                    <Window image={project.image} alt="" category={project.category} />
                  </div>
                  <div className="fcard__front">
                    <span className="fcard__title">{project.title}</span>
                    <span className="fcard__stack">{project.stack.join(', ')}</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
          <li className="fcard fcard--more" data-tone="navy">
            <a className="fcard__link" href="#/projects">
              <span className="fcard__tab">All work</span>
              <div className="fcard__back">
                <div className="fcard__front fcard__front--more">
                  <span className="fcard__title">See all projects</span>
                  <ArrowIcon className="fcard__arrow" />
                </div>
              </div>
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}