import { useRef } from 'react'

/**
 * @param {Object} props
 * @param {string} props.idBase the panel ids must be `${idBase}-${tab.id}`
 * @param {{ id: string, label: string, icon: React.ComponentType }[]} props.tabs
 */
export default function Tabs({ idBase, label, tabs, activeId, onChange }) {
  const buttons = useRef({})

  function handleKeyDown(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    const index = tabs.findIndex((tab) => tab.id === activeId)
    const next = tabs[(index + step + tabs.length) % tabs.length]
    onChange(next.id)
    buttons.current[next.id].focus()
  }

  return (
    <div role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="inline-flex gap-1 rounded-xl bg-accent/8 p-1">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId
        return (
          <button
            key={tab.id}
            ref={(element) => {
              buttons.current[tab.id] = element
            }}
            type="button"
            role="tab"
            id={`${idBase}-${tab.id}-tab`}
            aria-controls={`${idBase}-${tab.id}`}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`flex min-h-8 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition-colors ${
              isActive ? 'bg-white text-accent shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            <tab.icon size={15} className="max-sm:hidden" aria-hidden="true" /> {tab.label}
          </button>
        )
      })}
    </div>
  )
}
