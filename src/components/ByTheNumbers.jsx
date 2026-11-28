import { stats, statsNote } from '../content/stats.js'
import Kicker from './Kicker.jsx'

export default function ByTheNumbers() {
  return (
    <aside
      aria-labelledby="by-the-numbers"
      className="flex flex-col gap-4 lg:border-l lg:border-ink lg:pl-7"
    >
      <Kicker as="h2" id="by-the-numbers">
        By the numbers
      </Kicker>
      {stats.map((stat) => (
        <div key={stat.figure} className="border-t border-ink pt-3.5">
          <p className="font-mono text-[44px] leading-tight font-medium text-accent">{stat.figure}</p>
          <p className="text-[15px] leading-[1.45] text-ink-soft">{stat.text}</p>
        </div>
      ))}
      <p className="text-xs text-ink-muted">{statsNote}</p>
    </aside>
  )
}
