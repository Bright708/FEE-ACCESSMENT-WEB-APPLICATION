import ButtonLink from './ButtonLink.jsx'
import Kicker from './Kicker.jsx'

export default function LeadStory() {
  return (
    <article className="flex min-w-0 flex-col gap-[18px] lg:pr-8">
      <Kicker>Accommodation · 2026/27</Kicker>
      <h1 className="font-serif text-[clamp(2.25rem,7vw,3.5rem)] leading-[1.04] font-extrabold tracking-[-0.01em] text-balance">
        Your hostel fee went up. Did anyone ask Rent Control?
      </h1>
      <p className="font-serif text-[clamp(1.1875rem,3.2vw,1.375rem)] leading-[1.45] text-ink-soft">
        None of the students we surveyed had their increase explained before they paid. Here is how
        to check your fee and ask for an assessment, in five minutes.
      </p>
      <div className="flex flex-col gap-3 pt-1.5 sm:flex-row sm:flex-wrap">
        <ButtonLink to="/letter">Write my letter</ButtonLink>
        <ButtonLink to="/fees" variant="outline">
          Check my hostel&apos;s fees
        </ButtonLink>
      </div>
    </article>
  )
}
