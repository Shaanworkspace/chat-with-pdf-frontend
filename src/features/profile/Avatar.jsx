import { AVATAR_COLORS } from './avatarColors.js'
import { useProfile } from './useProfile.js'

const SIZES = { small: 'size-9 text-sm', large: 'size-20 text-2xl' }

function getInitials(name) {
  const words = name.split(/[\s._-]+/).filter(Boolean)
  return words
    .slice(0, 2)
    .map((word) => [...word][0].toUpperCase())
    .join('')
}

export default function Avatar({ size = 'small' }) {
  const { settings, displayName } = useProfile()
  const color = AVATAR_COLORS.find((item) => item.id === settings.color) ?? AVATAR_COLORS[0]

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: color.value }}
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white transition-colors ${SIZES[size]}`}
    >
      {getInitials(displayName)}
    </span>
  )
}
