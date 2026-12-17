import { useState } from 'react'
import Folder from '../components/Folder.jsx'
import Window from '../components/Window.jsx'
import { ExternalIcon } from '../components/Icons.jsx'
import { projects } from '../data.js'

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export default function Projects() {
  // The tabs are built from your data: add a project with a new category and a new tab appears.
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const tabs = categories.map((label) => ({ id: slug(label), label }))
  const [active, setActive] = useState(tabs[0].id)
  const shown = active === 'all' ? projects : projects.filter((project) => slug(project.category) === active)

  return (
    <div className="view__inner">
      <header className="view__head">
        <h1 className="view__title">Projects</h1>
        <p className="view__note hand">things I’ve built so far</p>
      </header>

      <Folder idBase="projects" tabs={tabs} active={active} onChange={setActive} label="Project categories">
        <ul className="proj-grid">
          {shown.map((project) => (
            <li key={project.title} className="proj">
              <Window image={project.image} alt={project.imageAlt} category={project.category} />
              <div className="proj__body">
                <p className="proj__category">{project.category}</p>
                <h2 className="proj__title">{project.title}</h2>
                <p className="proj__desc">{project.description}</p>
                <ul className="proj__stack" aria-label="Built with">
                  {project.stack.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
                {project.href && (
                  <a className="btn btn--solid proj__link" href={project.href} target="_blank" rel="noreferrer">
                    View on {project.linkLabel}
                    <ExternalIcon />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Folder>
    </div>
  )
}