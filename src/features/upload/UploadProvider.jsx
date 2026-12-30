import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { createChat } from '../../api/chats.js'
import { saveFileName } from '../../storage/fileNames.js'
import { savePdf } from '../../storage/pdfStore.js'
import { useChats } from '../sidebar/useChats.js'
import { UploadContext } from './useUpload.js'
import { validatePdf } from './validatePdf.js'

/**
 * Holds the running upload above the pages, so it survives opening another chat
 * and a second upload stays blocked everywhere.
 */
export function UploadProvider({ userId, children }) {
  const { addChat } = useChats()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [uploadingName, setUploadingName] = useState('')
  const [error, setError] = useState('')
  const isUploading = useRef(false)
  const currentPath = useRef(null)

  useEffect(() => {
    currentPath.current = pathname
    return () => {
      currentPath.current = null
    }
  }, [pathname])

  const value = useMemo(() => {
    async function upload(files) {
      if (isUploading.current) return
      const problem = validatePdf(files)
      setError(problem)
      if (problem) return

      const [file] = files
      isUploading.current = true
      setUploadingName(file.name)
      try {
        const session = await createChat(file)
        saveFileName(userId, session.chatSessionId, file.name)
        await savePdf(userId, session.documentId, file)
        addChat(session)
        // Open the new chat, unless the user went to read another one in the meantime.
        if (currentPath.current === '/') navigate(`/chats/${session.chatSessionId}`)
      } catch (uploadError) {
        setError(uploadError.message)
      } finally {
        isUploading.current = false
        setUploadingName('')
      }
    }

    return { uploadingName, error, upload }
  }, [uploadingName, error, userId, addChat, navigate])

  return <UploadContext value={value}>{children}</UploadContext>
}
