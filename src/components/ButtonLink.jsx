import { Link } from 'react-router'

const variants = {
  solid: 'bg-accent text-paper hover:bg-accent-hover hover:text-paper',
  outline: 'text-accent hover:bg-white hover:text-accent-hover',
}

export default function ButtonLink({ to, variant = 'solid', children }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-12 w-full items-center justify-center border-[1.5px] border-accent px-[22px] py-3 text-base font-bold no-underline sm:w-auto ${variants[variant]}`}
    >
      {children}
    </Link>
  )
}
