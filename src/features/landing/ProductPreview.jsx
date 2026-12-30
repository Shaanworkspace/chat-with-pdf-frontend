/** An example of the app, drawn in HTML. The question and answer come from a real run. */
export default function ProductPreview() {
  return (
    <figure className="glass rounded-3xl p-2.5 text-left sm:p-4">
      <div className="grid gap-2.5 sm:gap-4 md:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col rounded-2xl bg-white/85 p-5 sm:p-7">
          <p className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-white">
            Why did the library close in 1987, and how long did the repairs take?
          </p>
          <p className="mt-6 leading-[1.6]">
            The library closed in 1987 because a flood reached the ground floor, and the repair work took
            three years.
          </p>
          <p className="mt-3">
            <span className="highlight">
              Page 2<span className="font-normal">, chunk 0</span>
            </span>
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center justify-between text-sm text-muted">
            <span className="font-semibold text-ink">harbor-library.pdf</span>
            <span>2 / 3</span>
          </div>
          <p className="mt-6 leading-[1.8]">
            <mark className="marker text-ink">
              The library closed for repairs in 1987 after a flood reached the ground floor. The repair work
              took three years
            </mark>{' '}
            and cost two million crowns. During that time the books were kept in a school gymnasium and lent
            out from there every Saturday.
          </p>
        </div>
      </div>
      <figcaption className="pt-3 pb-1 text-center text-sm text-muted">
        Example: a question, its answer, and the page behind it
      </figcaption>
    </figure>
  )
}
