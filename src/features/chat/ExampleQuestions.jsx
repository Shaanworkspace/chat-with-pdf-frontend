import { BookOpenText, CalendarDays, ListChecks } from 'lucide-react'
import PageStack from '../upload/PageStack.jsx'

const EXAMPLES = [
  { icon: BookOpenText, question: 'What is this PDF about?' },
  { icon: ListChecks, question: 'What are the main points?' },
  { icon: CalendarDays, question: 'Which dates and numbers are mentioned?' },
]

export default function ExampleQuestions({ onPick }) {
  return (
    <div className="flex flex-col items-center py-4 text-center sm:py-8">
      <PageStack />
      <h2 className="mt-8 text-2xl font-bold tracking-tight">Ask your first question</h2>
      <p className="mt-2 max-w-md text-muted">Use your own words, or start with one of these.</p>
      <ul className="mt-7 grid w-full gap-3 sm:grid-cols-3">
        {EXAMPLES.map(({ icon: Icon, question }) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => onPick(question)}
              className="flex h-full w-full items-center gap-3 rounded-2xl border border-line bg-white/85 p-4 text-left text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 sm:flex-col sm:items-start"
            >
              <Icon size={20} className="shrink-0 text-accent" aria-hidden="true" />
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
