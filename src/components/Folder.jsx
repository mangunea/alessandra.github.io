import { useRef } from 'react'
import { ArrowIcon } from './Icons.jsx'

// A blue folder with tabs. Clicking a tab (or using the arrow keys) switches the paper inside.
// props: tabs = [{ id, label }], active = id of the open tab, onChange(id), label = name for screen readers
export default function Folder({ idBase, tabs, active, onChange, label, children }) {
  const tabRefs = useRef([])

  function onKeyDown(event, index) {
    const last = tabs.length - 1
    let next = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    onChange(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="folder">
      <div className="folder__tabs" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${idBase}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${idBase}-panel`}
              tabIndex={selected ? 0 : -1}
              className="folder-tab"
              style={{ zIndex: selected ? tabs.length + 1 : tabs.length - index }}
              onClick={() => onChange(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {tab.label}
              <ArrowIcon className="folder-tab__arrow" />
            </button>
          )
        })}
      </div>
      <div className="folder__body">
        <div
          className="folder__sheet"
          role="tabpanel"
          id={`${idBase}-panel`}
          aria-labelledby={`${idBase}-tab-${active}`}
        >
          {children}
        </div>
      </div>
    </div>
  )
}