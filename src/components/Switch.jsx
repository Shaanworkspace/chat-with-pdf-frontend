import { useId } from 'react'

export default function Switch({ label, hint, isOn, onChange }) {
  const id = useId()

  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div>
        <p id={id} className="font-medium">
          {label}
        </p>
        <p id={`${id}-hint`} className="mt-0.5 text-sm text-muted">
          {hint}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={id}
        aria-describedby={`${id}-hint`}
        onClick={() => onChange(!isOn)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${isOn ? 'bg-accent' : 'bg-[#7c879e]'}`}
      >
        <span
          className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform ${isOn ? 'translate-x-5' : ''}`}
        />
      </button>
    </div>
  )
}
