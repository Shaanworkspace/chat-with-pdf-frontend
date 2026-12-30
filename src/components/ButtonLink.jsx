import { Link } from 'react-router'
import { BUTTON_BASE, BUTTON_VARIANTS } from './buttonStyles.js'

/** A link that looks like a button. */
export default function ButtonLink({ variant = 'primary', className = '', ...props }) {
  return <Link className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${className}`} {...props} />
}
