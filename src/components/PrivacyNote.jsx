import Kicker from './Kicker.jsx'

const paragraphs = [
  'Fee reports carry no names. Receipts you upload are visible only to you, as your own proof.',
  "A hostel's averages appear only after five students have reported, so no single fee can be traced back.",
  'Your letter is put together on your own phone and is never stored with your name.',
]

export default function PrivacyNote() {
  return (
    <section
      aria-labelledby="privacy-note"
      className="grid gap-8 border-b border-ink py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <div>
        <Kicker>Editor&apos;s note on privacy</Kicker>
        <h2
          id="privacy-note"
          className="mt-2.5 font-serif text-[clamp(1.75rem,5vw,2.125rem)] leading-[1.1] font-extrabold"
        >
          Nobody will know it was you.
        </h2>
      </div>
      <div className="font-serif text-[19px] leading-[1.6] text-ink [column-rule:1px_solid_var(--color-rule-light)] [columns:2_260px] gap-8">
        {paragraphs.map((text) => (
          <p key={text} className="mb-3.5 break-inside-avoid last:mb-0">
            {text}
          </p>
        ))}
      </div>
    </section>
  )
}
