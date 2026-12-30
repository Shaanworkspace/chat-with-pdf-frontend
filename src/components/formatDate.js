const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
const dateTimeFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export const formatDate = (isoDate) => dateFormat.format(new Date(isoDate))
export const formatDateTime = (isoDate) => dateTimeFormat.format(new Date(isoDate))
