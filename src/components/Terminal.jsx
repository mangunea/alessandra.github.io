import { profile, projects } from '../data.js'

const slug = (text) => text.toLowerCase().replace(/\s+/g, '-')

export default function Terminal() {
  return (
    <div className="shell" aria-hidden="true">
      <div className="shell__bar">
        <span className="term__dots">
          <i />
          <i />
          <i />
        </span>
        <span>~/portfolio</span>
      </div>
      <div className="shell__body">
        <p>
          <span className="shell__prompt">$</span> whoami
        </p>
        <p className="shell__out">{profile.firstName.toLowerCase()}, cs student</p>
        <p>
          <span className="shell__prompt">$</span> status
        </p>
        <p className="shell__out">{profile.status.toLowerCase()}</p>
        <p>
          <span className="shell__prompt">$</span> ls projects/
        </p>
        <p className="shell__out">{projects.map((project) => slug(project.title)).join('  ')}</p>
        <p>
          <span className="shell__prompt">$</span> <span className="shell__cursor" />
        </p>
      </div>
    </div>
  )
}