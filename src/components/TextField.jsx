import { useId } from 'react'

/** A labelled input with an inline error. `children` sits inside the field, on the right. */
export default function TextField({ label, hint, error, children, ...inputProps }) {
  const id = useId()
  const note = error || hint

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          className={`h-11 w-full rounded-xl border bg-white px-3.5 ${children ? 'pr-12' : ''} ${error ? 'border-danger' : 'border-line'}`}
          {...inputProps}
        />
        {children}
      </div>
      {note && (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
