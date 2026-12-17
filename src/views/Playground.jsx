import { useState } from 'react'
import Polaroid from '../components/Polaroid.jsx'
import { playground } from '../data.js'

// A slight tilt for each photo, repeated if you add more.
const TILTS = [-4, 3, -2, 5]

export default function Playground() {
  // Which photo was moved last, so it stays on top of the others.
  const [raised, setRaised] = useState(-1)

  return (
    <div className="view__inner">
      <header className="view__head">
        <h1 className="view__title">Playground</h1>
        <p className="view__note hand">some other stuff I do for fun</p>
        <p className="view__hint hand">psst, you can drag these around</p>
      </header>

      <div className="board">
        {playground.map((item, index) => (
          <Polaroid
            key={item.title}
            image={item.image}
            alt={item.imageAlt}
            title={item.title}
            note={item.note}
            rotate={TILTS[index % TILTS.length]}
            movable
            raised={raised === index}
            onRaise={() => setRaised(index)}
          />
        ))}
      </div>
    </div>
  )
}