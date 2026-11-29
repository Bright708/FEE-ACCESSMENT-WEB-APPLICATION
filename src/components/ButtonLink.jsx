import { Link } from 'react-router'
import { buttonClass } from './buttonClass.js'

export default function ButtonLink({ to, variant = 'solid', children }) {
  return (
    <Link to={to} className={buttonClass(variant)}>
      {children}
    </Link>
  )
}
