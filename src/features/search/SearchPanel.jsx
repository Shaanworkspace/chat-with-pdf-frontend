import { useState } from 'react'
import { searchPassages } from '../../api/search.js'
import Button from '../../components/Button.jsx'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import Spinner from '../../components/Spinner.jsx'
import PassageItem from './PassageItem.jsx'

export default function SearchPanel({ documentId, openSourceId, onOpenSource }) {
  const [query, setQuery] = useState('')
  const [passages, setPassages] = useState(null)
  const [error, setError] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  async function search(event) {
    event?.preventDefault()
    if (isSearching || !query.trim()) return
    setIsSearching(true)
    setError('')
    setPassages(null)
    try {
      setPassages(await searchPassages(documentId, query.trim()))
    } catch (searchError) {
      setError(searchError.message)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="h-full overflow-y-auto px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-muted">
          These are the raw passages the vector database finds before the AI writes an answer.
        </p>
        <form onSubmit={search} className="mt-4 flex gap-2">
          <input
            type="text"
            aria-label="Search this PDF"
            placeholder="Search this PDF"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-3.5 placeholder:text-muted"
          />
          <Button type="submit" disabled={isSearching || !query.trim()} className="min-h-11">
            Search
          </Button>
        </form>

        <div role="status" className="mt-5 text-sm text-muted">
          {isSearching && (
            <span className="flex items-center gap-2">
              <Spinner /> Searching your PDF
            </span>
          )}
          {passages?.length === 0 &&
            'No passages found. If you just uploaded this PDF, wait a few seconds and search again.'}
          {passages?.length > 0 && `Passages found: ${passages.length}`}
        </div>
        {error && <ErrorMessage onRetry={() => search()}>{error}</ErrorMessage>}

        {passages?.length > 0 && (
          <ol className="mt-3 space-y-3">
            {passages.map((passage) => {
              const sourceId = `passage-${passage.page}-${passage.chunkIndex}`
              return (
                <PassageItem
                  key={sourceId}
                  passage={passage}
                  isOpen={openSourceId === sourceId}
                  onOpen={() => onOpenSource(sourceId, passage.page)}
                />
              )
            })}
          </ol>
        )}
      </div>
    </div>
  )
}
