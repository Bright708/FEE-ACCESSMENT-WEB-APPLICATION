import { Link, NavLink } from 'react-router'
import TodayLine from './TodayLine.jsx'

const navItems = [
  { to: '/fees', label: 'Fees by hostel' },
  { to: '/letter', label: 'Write a letter' },
  { to: '/privacy', label: 'Privacy' },
]

const mastheadStyles = {
  large: {
    wrapper: 'pt-7 pb-3.5',
    title: 'text-[clamp(2.5rem,11vw,4.75rem)]',
    tagline: 'pt-3',
  },
  small: {
    wrapper: 'pt-5 pb-2.5',
    title: 'text-[clamp(2rem,7vw,2.75rem)]',
    tagline: 'pt-2',
  },
}

export default function SiteHeader({ masthead = 'large' }) {
  const styles = mastheadStyles[masthead]

  return (
    <header className="print:hidden">
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-ink py-3.5 text-[13px] text-ink-muted">
        <TodayLine />
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className="no-underline aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={`border-b-4 border-double border-ink text-center ${styles.wrapper}`}>
        <Link
          to="/"
          className={`inline-block font-serif leading-none font-extrabold tracking-[-0.02em] text-ink no-underline hover:text-ink ${styles.title}`}
        >
          The Fee Ledger
        </Link>
        <p className={`text-[12px] leading-relaxed tracking-[0.14em] text-ink-muted sm:text-[13px] ${styles.tagline}`}>
          INDEPENDENT · BY STUDENTS, FOR STUDENTS · UNIVERSITY OF GHANA
        </p>
      </div>
    </header>
  )
}
