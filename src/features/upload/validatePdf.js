// The backend accepts 3 MB for the whole request, so leave room for the form data around the file.
const MAX_BYTES = 2.9 * 1024 * 1024

/** @param {File[]} files @returns {string} the reason these files cannot be uploaded, or '' */
export function validatePdf(files) {
  if (files.length !== 1) return 'Upload one PDF at a time.'
  const [file] = files
  if (file.type !== 'application/pdf') return 'This is not a PDF. Choose a PDF file.'
  if (file.size === 0) return 'This file is empty. Choose another PDF.'
  if (file.size > MAX_BYTES) return 'This PDF is too large. Choose one up to 2.9 MB.'
  return ''
}
