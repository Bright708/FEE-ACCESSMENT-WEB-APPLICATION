import { useEffect, useState } from 'react'
import Kicker from '../components/Kicker.jsx'
import AboutYouFields from '../components/letter/AboutYouFields.jsx'
import FeeFields from '../components/letter/FeeFields.jsx'
import HostelFields from '../components/letter/HostelFields.jsx'
import LetterPreview from '../components/letter/LetterPreview.jsx'
import QuestionFields from '../components/letter/QuestionFields.jsx'
import SendActions from '../components/letter/SendActions.jsx'
import { buildLetter, emptyLetterInput } from '../lib/letter.js'
import { useDocumentTitle } from '../lib/useDocumentTitle.js'

// The draft kept on this device. "About you" fields are left out on purpose,
// so a shared or borrowed phone never shows someone else's name.
const DRAFT_KEY = 'fee-ledger:letter-draft'
const DRAFT_FIELDS = ['hostel', 'hostelOther', 'roomType', 'feeLast', 'feeThis', 'basis', 'explained', 'facilities', 'facilityOther']

function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}')
    const draft = { ...emptyLetterInput }
    for (const field of DRAFT_FIELDS) {
      if (typeof saved[field] === typeof emptyLetterInput[field]) draft[field] = saved[field]
    }
    if (!Array.isArray(draft.facilities)) draft.facilities = []
    return draft
  } catch {
    return { ...emptyLetterInput }
  }
}

function saveDraft(input) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(Object.fromEntries(DRAFT_FIELDS.map((f) => [f, input[f]]))))
  } catch {
    // storage unavailable (private mode): the form still works
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    // nothing to clear
  }
}

export default function Letter() {
  useDocumentTitle('Write your fee assessment letter | The Fee Ledger')
  const [input, setInput] = useState(loadDraft)
  const [today] = useState(() => new Date())

  useEffect(() => saveDraft(input), [input])

  const update = (field, value) => setInput((prev) => ({ ...prev, [field]: value }))
  const letter = buildLetter(input, { date: today })

  function handleClear() {
    clearDraft()
    setInput({ ...emptyLetterInput })
  }

  return (
    <main>
      <div className="flex flex-col gap-2 border-b border-ink pt-7 pb-6 print:hidden">
        <Kicker>Fee assessment request</Kicker>
        <h1 className="font-serif text-[clamp(2.125rem,6vw,2.75rem)] leading-[1.05] font-extrabold">
          Write your letter to Rent Control
        </h1>
        <p className="text-base text-ink-soft">
          Fill in the form and your letter writes itself. Your name stays on your phone, in the letter you send.
        </p>
      </div>

      <div className="grid gap-10 pt-7 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] print:block print:p-0">
        <form
          className="flex flex-col gap-6 lg:border-r lg:border-rule-light lg:pr-8 print:hidden"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <HostelFields input={input} update={update} />
          <FeeFields input={input} update={update} />
          <QuestionFields input={input} update={update} />
          <AboutYouFields input={input} update={update} />
          <button
            type="button"
            onClick={handleClear}
            className="min-h-11 cursor-pointer self-start text-sm text-accent underline underline-offset-4"
          >
            Clear the form
          </button>
        </form>

        <section aria-labelledby="your-letter" className="flex min-w-0 flex-col gap-4">
          <div className="print:hidden">
            <Kicker as="h2" id="your-letter">
              Your letter
            </Kicker>
          </div>
          <LetterPreview letter={letter} />
          <SendActions input={input} letter={letter} />
        </section>
      </div>
    </main>
  )
}
