import { CircleAlert } from 'lucide-react'

/** An error in words, with an optional "Try again" button. */
export default function ErrorMessage({ children, onRetry, className = '' }) {
  return (
    <div role="alert" className={`flex items-start gap-2 text-sm text-danger ${className}`}>
      <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div>
        <p>{children}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-1 block font-semibold text-accent underline underline-offset-2"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  )
}
