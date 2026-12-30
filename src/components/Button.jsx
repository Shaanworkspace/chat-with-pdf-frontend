import { BUTTON_BASE, BUTTON_VARIANTS } from './buttonStyles.js'

export default function Button({ variant = 'primary', className = '', type = 'button', ...props }) {
  return (
    <button type={type} className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${className}`} {...props} />
  )
}
