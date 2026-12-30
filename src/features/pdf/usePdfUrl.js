import { useEffect, useState } from 'react'
import { loadPdf } from '../../storage/pdfStore.js'

/** @returns {{ status: 'loading' | 'ready' | 'missing', url: string }} an object URL for the stored PDF */
export function usePdfUrl(userId, documentId) {
  const [pdf, setPdf] = useState({ status: 'loading', url: '' })

  useEffect(() => {
    let isActive = true
    let url = ''

    loadPdf(userId, documentId).then((file) => {
      if (!isActive) return
      if (file) url = URL.createObjectURL(file)
      setPdf({ status: file ? 'ready' : 'missing', url })
    })

    return () => {
      isActive = false
      // The browser keeps the whole file in memory until the URL is revoked.
      if (url) URL.revokeObjectURL(url)
    }
  }, [userId, documentId])

  return pdf
}
