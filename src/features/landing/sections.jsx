import { BookOpenCheck, Files, PanelRight, SearchCheck } from 'lucide-react'
import Section from './Section.jsx'

const STEPS = [
  { title: 'Upload a PDF', text: 'Drop in a report, a paper or a contract with real text, up to 2.9 MB.' },
  { title: 'Ask in your own words', text: 'Follow-up questions work too. The chat remembers what you just asked.' },
  { title: 'Check the source', text: 'Click a yellow mark and the PDF opens at that page. The chunk index names the passage.' },
]

const FEATURES = [
  {
    icon: BookOpenCheck,
    title: 'Answers with page and chunk',
    text: 'Each answer lists the pages and chunks it used. If the PDF does not say, you are told so instead of getting a guess.',
  },
  {
    icon: PanelRight,
    title: 'The PDF beside the chat',
    text: 'Read the source and the answer side by side, without switching windows.',
  },
  {
    icon: SearchCheck,
    title: 'Search the raw text',
    text: 'See the exact passages found for a question, with their rank, page, chunk and score.',
  },
  {
    icon: Files,
    title: 'One chat per PDF',
    text: 'Every PDF keeps its own conversation, so you can come back to it later.',
  },
]

const QUESTIONS = [
  {
    question: 'Which PDFs work?',
    answer: 'PDFs with real text, up to 2.9 MB. Scanned pages are pictures, so their text cannot be read.',
  },
  {
    question: 'What is a chunk index?',
    answer:
      'Your PDF is split into short passages called chunks. The index counts them on each page, starting at 0. So "Page 2, chunk 0" means the first passage on page 2.',
  },
  {
    question: 'Where is my PDF kept?',
    answer:
      'A copy of the file stays in your browser for the preview. Its text is stored on the server and sent to an AI service to find and write answers, so do not upload anything secret.',
  },
  {
    question: 'Can an answer be wrong?',
    answer: 'Yes. AI can misread a passage. That is why every answer links to its pages: open them and check.',
  },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works" title="From upload to answer in three steps">
      <ol className="grid gap-8 md:grid-cols-3">
        {STEPS.map(({ title, text }, index) => (
          <li key={title} className="border-t-2 border-accent pt-5">
            <span className="text-sm font-semibold text-accent">Step {index + 1}</span>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Features() {
  return (
    <Section id="features" title="Built for checking, not just asking">
      <ul className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <li key={title} className="glass rounded-3xl p-6 sm:p-8">
            <Icon size={26} className="text-accent" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Questions() {
  return (
    <Section id="questions" title="Good to know before you upload">
      <div className="glass divide-y divide-line rounded-3xl px-6 sm:px-8">
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <span aria-hidden="true" className="text-2xl leading-none font-normal text-accent transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[70ch] text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
