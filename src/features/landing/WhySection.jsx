import { SITE_NAME } from '../../site.js'
import Section from './Section.jsx'

const POINTS = [
  {
    title: 'The page number tells you where to look',
    text: 'Click it and the PDF opens at that page, next to the answer.',
  },
  {
    title: 'The chunk index tells you which passage',
    text: 'Each page is split into short passages, counted from 0. Chunk 1 is the second passage on its page.',
  },
  {
    title: 'The source is checked before you see it',
    text: 'An answer is shown only if every chunk it cites was really found in your PDF for that question.',
  },
]

const COMPARISON = [
  { need: 'Where you have to look', pageOnly: 'Somewhere on a full page', pageAndChunk: 'One short passage on that page' },
  { need: 'Two facts from the same page', pageOnly: 'Both get the same label', pageAndChunk: 'Each passage has its own label' },
  { need: 'Reading the source text', pageOnly: 'Scan the page yourself', pageAndChunk: 'See the passage, its chunk and its score in Search' },
]

export default function WhySection() {
  return (
    <Section id="why" title="Know the page and the exact passage">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <ul className="space-y-7">
          {POINTS.map(({ title, text }) => (
            <li key={title}>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <ChunkDiagram />
      </div>
      <Comparison />
    </Section>
  )
}

const CHUNKS = [
  ['w-full', 'w-11/12', 'w-4/5'],
  ['w-full', 'w-full', 'w-2/3'],
  ['w-11/12', 'w-full', 'w-1/2'],
]
const CITED_CHUNK = 1

/** A page split into chunks, with the cited one highlighted. */
function ChunkDiagram() {
  return (
    <figure className="glass rounded-3xl p-5 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">Your answer says</span>
        <span className="highlight">
          Page 4<span className="font-normal">, chunk {CITED_CHUNK}</span>
        </span>
      </div>
      <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
        <p className="text-sm font-semibold">Page 4 of your PDF</p>
        <ol className="mt-4 space-y-3">
          {CHUNKS.map((lines, index) => {
            const isCited = index === CITED_CHUNK
            return (
              <li
                key={index}
                className={`flex items-center gap-4 rounded-xl border p-3.5 ${isCited ? 'border-ink' : 'border-line'}`}
              >
                <span className={`w-16 shrink-0 text-sm ${isCited ? 'font-semibold' : 'text-muted'}`}>
                  Chunk {index}
                </span>
                <span aria-hidden="true" className="flex-1 space-y-2">
                  {lines.map((width, line) => (
                    <span
                      key={line}
                      className={`block h-2.5 rounded-sm ${width} ${isCited ? 'bg-highlighter' : 'bg-line'}`}
                    />
                  ))}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        Example: the answer came from the second passage on page 4
      </figcaption>
    </figure>
  )
}

function Comparison() {
  return (
    <div className="glass mt-12 rounded-3xl p-2 sm:p-4">
      <table className="w-full text-left max-sm:block">
        <caption className="sr-only">Citing only a page number compared with citing a page and a chunk index</caption>
        <thead className="max-sm:sr-only">
          <tr>
            <td className="p-4" />
            <th scope="col" className="p-4 font-semibold text-muted">
              Page number only
            </th>
            <th scope="col" className="rounded-t-2xl bg-accent p-4 font-semibold text-white">
              {SITE_NAME}: page and chunk index
            </th>
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {COMPARISON.map(({ need, pageOnly, pageAndChunk }) => (
            <tr key={need} className="border-line not-first:border-t max-sm:block max-sm:p-4">
              <th scope="row" className="font-semibold max-sm:block sm:p-4">
                {need}
              </th>
              <td className="text-muted max-sm:mt-2 max-sm:block sm:p-4">
                <span aria-hidden="true" className="sm:hidden">
                  Page only:{' '}
                </span>
                {pageOnly}
              </td>
              <td className="font-medium max-sm:mt-1 max-sm:block sm:bg-accent/8 sm:p-4">
                <span aria-hidden="true" className="text-accent sm:hidden">
                  {SITE_NAME}:{' '}
                </span>
                {pageAndChunk}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
