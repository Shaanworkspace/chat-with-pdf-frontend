import PageMark from '../../components/PageMark.jsx'

/** @param {{ passage: import('../../api/search.js').Passage }} props */
export default function PassageItem({ passage, isOpen, onOpen }) {
  const { rank, page, chunkIndex, score, text } = passage

  return (
    <li className="rounded-2xl border border-line bg-white/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <span className="font-semibold text-ink">Rank {rank}</span>
        <PageMark page={page} chunkIndex={chunkIndex} isOpen={isOpen} onOpen={onOpen} />
        <span>Chunk {chunkIndex}</span>
        <span>Score {score == null ? 'n/a' : score.toFixed(3)}</span>
      </div>
      <p className="mt-2 max-w-[70ch] leading-[1.6] whitespace-pre-line wrap-anywhere">{text}</p>
    </li>
  )
}
