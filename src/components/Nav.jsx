import { profile } from '../data.js'
import { FolderIcon } from './Icons.jsx'

const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/about', label: 'About' },
  { path: '/playground', label: 'Playground' },
]

export default function Nav({ route }) {
  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <a className="nav__logo" href="#/">
          <FolderIcon />
          <span>{profile.firstName}</span>
          <span className="visually-hidden"> home</span>
        </a>
        <ul className="nav__links">
          {LINKS.map((link) => (
            <li key={link.path}>
              <a href={`#${link.path}`} aria-current={route === link.path ? 'page' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}