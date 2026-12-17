import { asset } from '../utils.js'
import { CodeIcon, GamepadIcon } from './Icons.jsx'

// A small app-window frame for a project screenshot.
// With no image it shows an icon placeholder, which is hidden from screen readers.
const ICONS = { 'Game Development': GamepadIcon }

export default function Window({ image, alt = '', category }) {
  const Icon = ICONS[category] || CodeIcon

  return (
    <div className="win" aria-hidden={image ? undefined : 'true'}>
      <div className="win__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="win__body">
        {image ? <img src={asset(image)} alt={alt} loading="lazy" /> : <Icon className="win__icon" />}
      </div>
    </div>
  )
}