import ButtonLink from './ButtonLink.jsx'

export default function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 pt-10 pb-12">
      <p className="flex-[1_1_400px] font-serif text-[clamp(1.5rem,4.5vw,1.75rem)] leading-tight font-semibold">
        Five minutes now could save you hundreds of cedis.
      </p>
      <ButtonLink to="/letter">Write my letter</ButtonLink>
      <p className="basis-full text-xs text-ink-muted">
        Not affiliated with the University of Ghana, UGEL or the Rent Control Department.
      </p>
    </footer>
  )
}
