/** A source in highlighter yellow. Clicking it opens that page of the PDF. */
export default function PageMark({ page, chunkIndex, showChunk = false, isOpen, onOpen }) {
  return (
    <button
      type="button"
      className="highlight"
      title={`Page ${page}, chunk ${chunkIndex}`}
      aria-current={isOpen ? 'true' : undefined}
      onClick={onOpen}
    >
      Page {page}
      {showChunk && <span className="font-normal">, chunk {chunkIndex}</span>}
    </button>
  )
}
