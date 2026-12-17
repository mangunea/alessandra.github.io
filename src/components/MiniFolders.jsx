import { useRef, useState } from 'react'

// Little decorative folders around the home page name. Mouse and pen users can drag them;

const FOLDERS = [
  { label: 'aws', tone: 'sky', place: 'mini--a', rotate: -8 },
  { label: 'kubernetes', tone: 'deep', place: 'mini--b', rotate: 6 },
  { label: 'arduino', tone: 'blue', place: 'mini--c', rotate: -4 },
  { label: 'docker', tone: 'sky', place: 'mini--d', rotate: 9 },
]

function MiniFolder({ label, tone, place, rotate }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)

  function onPointerDown(event) {
    if (event.pointerType === 'touch') return
    const area = event.currentTarget.closest('.hero').getBoundingClientRect()
    const rect = event.currentTarget.getBoundingClientRect()
    drag.current = {
      px: event.clientX,
      py: event.clientY,
      ox: pos.x,
      oy: pos.y,
      // The furthest the folder may move while staying inside the hero.
      minX: pos.x + (area.left - rect.left),
      maxX: pos.x + (area.right - rect.right),
      minY: pos.y + (area.top - rect.top),
      maxY: pos.y + (area.bottom - rect.bottom),
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function onPointerMove(event) {
    const d = drag.current
    if (!d) return
    const clamp = (value, low, high) => Math.min(Math.max(value, low), high)
    setPos({
      x: clamp(d.ox + event.clientX - d.px, d.minX, d.maxX),
      y: clamp(d.oy + event.clientY - d.py, d.minY, d.maxY),
    })
  }

  function stopDrag() {
    drag.current = null
    setDragging(false)
  }

  return (
    <div
      className={`mini ${place}`}
      data-tone={tone}
      data-dragging={dragging}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) rotate(${rotate}deg)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <span className="mini__tab" />
      <span className="mini__body">{label}</span>
    </div>
  )
}

export default function MiniFolders() {
  return (
    <div className="minis" aria-hidden="true">
      {FOLDERS.map((folder) => (
        <MiniFolder key={folder.label} {...folder} />
      ))}
    </div>
  )
}