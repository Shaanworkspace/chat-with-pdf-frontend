/** A titled block of the landing page. The header links to its id. */
export default function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <h2 id={`${id}-title`} className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  )
}
