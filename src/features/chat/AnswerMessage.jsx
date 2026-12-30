import Markdown from 'react-markdown'
import PageMark from '../../components/PageMark.jsx'
import CopyButton from './CopyButton.jsx'

const markdownComponents = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
}

/** @param {import('../../api/chats.js').Citation[]} citations */
function withoutDuplicates(citations) {
  const byKey = new Map(citations.map((item) => [`${item.pageNumber}-${item.chunkIndex}`, item]))
  return [...byKey.entries()]
}

export default function AnswerMessage({ message, openSourceId, onOpenSource }) {
  // No citations means the backend found no supported answer in the PDF.
  if (message.citations.length === 0) {
    return (
      <div className="rounded-2xl rounded-bl-md border border-dashed border-[#c3ccde] bg-white/50 p-5 text-muted">
        <p>{message.text}</p>
        <p className="mt-1 text-sm">
          Try rephrasing. If you just uploaded this PDF, wait a few seconds and ask again.
        </p>
      </div>
    )
  }

  return (
    <article className="rounded-2xl rounded-bl-md border border-line bg-white/85 p-5 shadow-sm shadow-accent/5">
      <div className="answer">
        {/* Raw HTML is ignored by default. Images are blocked too: an image URL
            written by the model would make the browser contact an unknown server. */}
        <Markdown components={markdownComponents} disallowedElements={['img']}>
          {message.text}
        </Markdown>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3">
        <span className="mr-1 text-sm text-muted">Found on</span>
        {withoutDuplicates(message.citations).map(([key, { pageNumber, chunkIndex }]) => {
          const sourceId = `message-${message.id}-${key}`
          return (
            <PageMark
              key={key}
              page={pageNumber}
              chunkIndex={chunkIndex}
              showChunk
              isOpen={openSourceId === sourceId}
              onOpen={() => onOpenSource(sourceId, pageNumber)}
            />
          )
        })}
        <span className="ml-auto">
          <CopyButton text={message.text} />
        </span>
      </div>
    </article>
  )
}
