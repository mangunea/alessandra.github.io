import { profile, projects } from '../data.js'
import Stickers from '../components/Stickers.jsx'
import Window from '../components/Window.jsx'
import { ArrowIcon } from '../components/Icons.jsx'

// Each featured folder cycles through these blues.
const TONES = ['sky', 'blue', 'deep']

function scrollToContact() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('contact')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

export default function Home() {
  const featured = projects.slice(0, 4)

  return (
    <div className="home">
      <section className="hero" aria-labelledby="home-name">
        <Stickers />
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
          here's some of the stuff I've made! 
        </h2>
        <ul className="carousel" aria-label="Featured projects">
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