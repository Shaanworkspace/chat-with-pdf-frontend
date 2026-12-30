import { useEffect, useState } from 'react'
import Button from '../../components/Button.jsx'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import { measurePdfs, removePdfs } from '../../storage/pdfStore.js'

function formatSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/** The PDF copies this browser keeps for the preview. */
export default function StoredPdfs({ userId }) {
  const [usage, setUsage] = useState(null)
  const [isConfirming, setIsConfirming] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true
    measurePdfs(userId).then((result) => isActive && setUsage(result))
    return () => {
      isActive = false
    }
  }, [userId])

  async function remove() {
    setIsConfirming(false)
    setError('')
    try {
      await removePdfs(userId)
    } catch {
      setError('Could not remove the copies.')
    }
    setUsage(await measurePdfs(userId))
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p role="status" className="font-medium">
            {!usage && 'Checking'}
            {usage?.count === 0 && 'No PDF copies in this browser'}
            {usage?.count > 0 && `PDF copies: ${usage.count} (${formatSize(usage.bytes)})`}
          </p>
          <p className="mt-0.5 text-sm text-muted">Used to show the PDF beside your chat.</p>
        </div>
        {usage?.count > 0 && !isConfirming && (
          <Button variant="quiet" onClick={() => setIsConfirming(true)}>
            Remove copies
          </Button>
        )}
      </div>
      {isConfirming && (
        <div className="mt-4 rounded-xl border border-danger/30 bg-danger/5 p-4">
          <p className="text-sm">
            The PDF preview will stop working for these chats, and it cannot be undone. Your chats and answers stay.
          </p>
          <div className="mt-3 flex gap-2">
            <Button variant="danger" onClick={remove}>
              Remove copies
            </Button>
            <Button variant="quiet" onClick={() => setIsConfirming(false)}>
              Keep them
            </Button>
          </div>
        </div>
      )}
      {error && <ErrorMessage className="mt-3">{error}</ErrorMessage>}
    </div>
  )
}
