import { useState } from 'react'
import { profile, contact } from '../data.js'

function CopyEmail({ email }) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied to clipboard.')
    } catch {
      setStatus('Could not copy. Select the address above and copy it.')
    }
    setTimeout(() => setStatus(''), 3000)
  }

  return (
    <>
      <button type="button" className="btn btn--light" onClick={copy}>
        Copy email
      </button>
      <span className="foot__status" role="status">
        {status}
      </span>
    </>
  )
}

// Shown under every view. The Contact me button on the home page scrolls here.
export default function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="foot__tab">Contact</div>
      <div className="foot__body">
        <h2 className="foot__title hand">{contact.title}</h2>
        <p className="foot__text">{contact.text}</p>
        <p className="foot__mail">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <div className="foot__actions">
          <CopyEmail email={profile.email} />
          {profile.links.map((link) => (
            <a key={link.href} className="btn btn--outline" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
        <div className="foot__strip">
          <span>{profile.name}</span>
          <span>{profile.role}</span>
          <span>{profile.year}</span>
        </div>
      </div>
    </footer>
  )
}