import { useEffect, useRef } from 'react'
import { buttonClass } from '../buttonClass.js'

const steps = [
  'Your email app will open with the letter ready.',
  'Attach photos of your receipts (last year and this year).',
  'Press Send.',
]

/** Short instructions shown before the email app opens. */
export default function EmailSteps({ mailto, onOpen, onClose }) {
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section aria-labelledby="email-steps" className="flex flex-col gap-4 border border-ink bg-white p-5">
      <h3 id="email-steps" ref={headingRef} tabIndex={-1} className="font-serif text-xl font-semibold">
        Before you send
      </h3>
      <ol className="flex flex-col gap-2 text-[15px] leading-snug">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="font-serif text-lg leading-none font-extrabold text-accent">{i + 1}.</span>
            {step}
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={mailto} onClick={onOpen} className={buttonClass('solid')}>
          Open my email app
        </a>
        <button type="button" onClick={onClose} className={buttonClass('outline')}>
          Not now
        </button>
      </div>
    </section>
  )
}
