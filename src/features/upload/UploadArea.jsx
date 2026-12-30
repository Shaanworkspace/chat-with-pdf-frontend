import { useState } from 'react'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import PageStack from './PageStack.jsx'
import { useUpload } from './useUpload.js'

const AREA = 'flex min-h-96 flex-col items-center justify-center rounded-3xl border-2 px-6 py-12 text-center'

export default function UploadArea() {
  const { uploadingName, error, upload } = useUpload()
  const [isDragging, setIsDragging] = useState(false)

  function handleDragLeave(event) {
    // Moving over a child element also fires dragleave.
    if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    upload([...event.dataTransfer.files])
  }

  function handleChange(event) {
    const files = [...event.target.files]
    event.target.value = '' // so the same file can be chosen again after an error
    if (files.length) upload(files)
  }

  if (uploadingName) {
    return (
      // Still catch drops here, or the browser would leave the app and open the file.
      <div
        role="status"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => event.preventDefault()}
        className={`${AREA} border-line bg-white/80 shadow-xl shadow-accent/8`}
      >
        <PageStack isReading />
        <p className="mt-8 text-xl font-semibold tracking-tight">Reading and indexing your PDF</p>
        <p className="mt-1 max-w-full truncate text-sm text-muted">{uploadingName}</p>
        <p className="mt-4 text-sm text-muted">This can take a minute. Keep this tab open.</p>
      </div>
    )
  }

  return (
    <div>
      <label
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`group ${AREA} cursor-pointer border-dashed shadow-xl shadow-accent/8 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
          isDragging ? 'border-accent bg-accent/8' : 'border-accent/25 bg-white/80 hover:border-accent/60 hover:bg-white'
        }`}
      >
        <input
          type="file"
          accept="application/pdf"
          aria-label="Upload PDF"
          onChange={handleChange}
          className="sr-only"
        />
        <PageStack isLifted={isDragging} />
        <span className="mt-8 text-2xl font-semibold tracking-tight">{isDragging ? 'Let go to upload' : 'Drop a PDF here'}</span>
        <span className="mt-1 text-sm text-muted">or choose one from your computer</span>
        <span className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-accent px-6 text-sm font-semibold text-white shadow-sm shadow-accent/30">
          Upload PDF
        </span>
        <span className="mt-6 text-sm text-muted">One PDF with real text (not a scan), up to 2.9 MB</span>
      </label>
      {error && <ErrorMessage className="mt-4">{error}</ErrorMessage>}
    </div>
  )
}
