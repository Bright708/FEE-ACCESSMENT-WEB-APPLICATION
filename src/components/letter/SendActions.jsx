import { useEffect, useRef, useState } from 'react'
import { LETTER_CONFIG } from '../../config/letter.js'
import { copyText } from '../../lib/clipboard.js'
import { recordLetterEvent, storageEnabled } from '../../lib/events.js'
import { buildMailto, isMailtoTooLong, letterAsText, missingFields, resolveHostel } from '../../lib/letter.js'
import { buttonClass } from '../buttonClass.js'
import EmailSteps from './EmailSteps.jsx'
import FollowupBox from './FollowupBox.jsx'
import SrcDelivery from './SrcDelivery.jsx'

const telHref = (phone) => `tel:${phone.replace(/\s/g, '')}`

export default function SendActions({ input, letter }) {
  const [triedToSend, setTriedToSend] = useState(false)
  const [showEmailSteps, setShowEmailSteps] = useState(false)
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')
  const [sent, setSent] = useState(false)
  const [followupDismissed, setFollowupDismissed] = useState(false)
  const copiedTimer = useRef(null)

  useEffect(() => () => clearTimeout(copiedTimer.current), [])

  const missing = missingFields(input)
  const mailto = buildMailto(LETTER_CONFIG.rentControlEmail, letter)

  function requireComplete() {
    setTriedToSend(true)
    return missing.length === 0
  }

  function markSent(action) {
    recordLetterEvent(action, input)
    setSent(true)
  }

  async function handleOpenEmail() {
    // Let the link open the mail app; copy first in case a long body gets cut off.
    if (isMailtoTooLong(mailto) && (await copyText(letterAsText(letter)))) {
      setNotice('Your letter is copied. Paste it into the email if it looks cut off.')
    }
    setShowEmailSteps(false)
    markSent('email')
  }

  async function handleCopy() {
    if (!requireComplete()) return
    if (await copyText(letterAsText(letter))) {
      setNotice('')
      setCopied(true)
      clearTimeout(copiedTimer.current)
      copiedTimer.current = setTimeout(() => setCopied(false), 2000)
      markSent('copy')
    } else {
      setNotice("We couldn't copy automatically. Press and hold on the letter to select and copy it.")
    }
  }

  function handlePrint() {
    if (!requireComplete()) return
    // The tab title becomes the suggested PDF file name.
    const previousTitle = document.title
    document.title = `Fee assessment letter - ${resolveHostel(input)}`
    window.addEventListener('afterprint', () => (document.title = previousTitle), { once: true })
    window.print()
    markSent('pdf')
  }

  return (
    <div className="flex flex-col gap-4 print:hidden">
      {triedToSend && missing.length > 0 && (
        <div role="alert" className="border-l-2 border-alert pl-3 text-[15px] text-alert">
          Before sending, please add: {missing.join('; ')}.
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          className={buttonClass('solid')}
          onClick={() => requireComplete() && setShowEmailSteps(true)}
        >
          Send by email
        </button>
        <button type="button" className={buttonClass('outline')} onClick={handleCopy}>
          <span aria-live="polite">{copied ? 'Copied' : 'Copy letter'}</span>
        </button>
        <button type="button" className={buttonClass('outline')} onClick={handlePrint}>
          Download PDF
        </button>
      </div>

      {LETTER_CONFIG.srcDeliveryEnabled && (
        <SrcDelivery input={input} letter={letter} requireComplete={requireComplete} onSent={() => setSent(true)} />
      )}

      {showEmailSteps && (
        <EmailSteps mailto={mailto} onOpen={handleOpenEmail} onClose={() => setShowEmailSteps(false)} />
      )}

      {notice && (
        <p role="status" className="border-l-2 border-accent pl-3 text-[15px]">
          {notice}
        </p>
      )}

      {sent && storageEnabled && !followupDismissed && (
        <FollowupBox onDismiss={() => setFollowupDismissed(true)} />
      )}

      <p className="text-[13px] leading-relaxed text-ink-muted">
        Rent Control may also ask you to fill in their own assessment form. Keep your receipts ready. Questions? Rent
        Control:{' '}
        {LETTER_CONFIG.rentControlPhones.map((phone, i) => (
          <span key={phone}>
            {i > 0 && ' or '}
            <a href={telHref(phone)}>{phone}</a>
          </span>
        ))}
        .
      </p>
    </div>
  )
}
