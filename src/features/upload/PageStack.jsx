const LINES = ['w-4/5', 'w-full', 'w-11/12', 'w-full', 'w-3/5']

/** A small stack of paper pages. While reading, a highlighter runs over the lines. */
export default function PageStack({ isReading = false, isLifted = false }) {
  return (
    <span aria-hidden="true" className={`page-stack ${isLifted ? 'is-lifted' : ''}`}>
      <span className="page" />
      <span className="page" />
      <span className="page">
        {LINES.map((width, index) => (
          <span
            key={index}
            style={{ '--line': index }}
            className={`page-line ${width} ${isReading ? 'is-reading' : ''}`}
          />
        ))}
      </span>
    </span>
  )
}
