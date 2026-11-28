const steps = [
  {
    title: 'Report what you paid',
    text: "Hostel, room type, last year's and this year's fee. No name, no account.",
  },
  {
    title: 'Get a ready-made letter',
    text: 'A polite request to Rent Control for a fee assessment, with your numbers already in it.',
  },
  {
    title: 'Build the public record',
    text: "Each report adds to your hostel's fee history, for freshers, parents and JCRs.",
  },
]

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="border-b border-ink py-9">
      <h2 id="how-it-works" className="sr-only">
        How it works
      </h2>
      <ol className="grid md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-2.5 border-t border-rule-light py-6 first:border-t-0 first:pt-0 md:border-t-0 md:border-l md:px-7 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <span aria-hidden="true" className="font-serif text-[40px] leading-none font-extrabold text-accent">
              {index + 1}.
            </span>
            <h3 className="font-serif text-2xl font-semibold">{step.title}</h3>
            <p className="text-base leading-[1.55] text-ink-soft">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
