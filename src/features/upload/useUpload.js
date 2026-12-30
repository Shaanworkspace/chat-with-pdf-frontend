import { createContext, use } from 'react'

export const UploadContext = createContext(null)

/** @returns {{ uploadingName: string, error: string, upload: (files: File[]) => Promise<void> }} `uploadingName` is '' when nothing is uploading */
export function useUpload() {
  return use(UploadContext)
}
