import Kicker from '../components/Kicker.jsx'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

const sections = [
  {
    title: 'What we store',
    items: [
      'An anonymous count each time a letter is emailed, copied or downloaded: the hostel, room type, the two fees, the percentage change, whether the fees were per year or per semester, and whether the increase was explained. Nothing that names you.',
      'Your WhatsApp number or email, only if you choose to leave it so we can ask once whether Rent Control replied.',
      'Your full letter, only if you choose SRC delivery and tick the box agreeing to share it.',
    ],
  },
  {
    title: 'What we never store',
    items: [
      'Your name, programme, level or contact details from the letter. They stay in your browser and go only where you send the letter.',
      'Your IP address or details about your phone, alongside anything we save. (Our hosting and database providers keep short-lived technical logs, as every website does.)',
      'Receipts. You attach them to your own email.',
    ],
  },
  {
    title: 'What stays on your phone',
    items: [
      'To save you typing, your hostel and fee answers are kept in this browser until you press "Clear the form". Your name and contact details are not.',
    ],
  },
  {
    title: 'Who can see the data',
    items: [
      'Only the student who runs The Fee Ledger. Hostel averages will be published only after at least five students have reported, so no single fee can be traced back.',
    ],
  },
  {
    title: 'Asking for deletion',
    items: [
      'Email [CONTACT EMAIL] with the number or email you left, or the date you used SRC delivery, and we will delete it.',
    ],
  },
]

export default function Privacy() {
  useDocumentTitle('Privacy | The Fee Ledger')

  return (
    <main className="max-w-[680px] pt-7 pb-14">
      <Kicker>Privacy</Kicker>
      <h1 className="mt-2 font-serif text-[clamp(2.125rem,6vw,2.75rem)] leading-[1.05] font-extrabold">
        What we keep, and what we don&apos;t
      </h1>
      <p className="mt-4 font-serif text-xl leading-normal text-ink-soft">
        The Fee Ledger is built so that the fee numbers we collect can&apos;t be traced back to you. Anything with
        your name or contact on it is saved only if you choose to share it.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="mt-8 border-t border-ink pt-5">
          <h2 className="font-serif text-2xl font-semibold">{section.title}</h2>
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-base leading-[1.6] text-ink-soft">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
