import { useRef, useState } from 'react'
import { asset } from '../utils.js'
import { SparkIcon } from './Icons.jsx'

// A taped-on photo. With movable set, mouse and pen users can drag it around its board.
// Dragging is off for touch so that scrolling the page still works on phones.
export default function Polaroid({
  image,
  alt = '',
  title,
  note,
  rotate = 0,
  movable = false,
  raised = false,
  onRaise,
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)

   function onPointerDown(event) {
    if (!movable || event.pointerType === 'touch') return
    const board = event.currentTarget.parentElement.getBoundingClientRect()
    const page = event.currentTarget.closest('.view').getBoundingClientRect()
    const rect = event.currentTarget.getBoundingClientRect()
    drag.current = {
      px: event.clientX,
      py: event.clientY,
      ox: pos.x,
      oy: pos.y,
      // Sideways: anywhere across the page. Up and down: stay on the board.
      minX: pos.x + (page.left - rect.left),
      maxX: pos.x + (page.right - rect.right),
      minY: pos.y + (board.top - rect.top),
      maxY: pos.y + (board.bottom - rect.bottom),
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    onRaise?.()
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
    <figure
      className="polaroid"
      data-movable={movable}
      data-dragging={dragging}
      data-raised={raised}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) rotate(${rotate}deg)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <span className="polaroid__tape" aria-hidden="true" />
      <div className="polaroid__photo">
        {image ? (
          <img src={asset(image)} alt={alt} draggable={false} loading="lazy" />
        ) : (
          <SparkIcon className="polaroid__empty" />
        )}
      </div>
      {(title || note) && (
        <figcaption className="polaroid__caption">
          {title && <span className="polaroid__title hand">{title}</span>}
          {note && <span className="polaroid__note">{note}</span>}
        </figcaption>
      )}
    </figure>
  )
}