import { useState } from 'react'
import { LETTER_CONFIG } from '../../config/letter.js'
import { recordLetterEvent, saveSrcLetter, storageEnabled } from '../../lib/events.js'
import { letterAsText } from '../../lib/letter.js'
import { buttonClass } from '../buttonClass.js'

/**
 * "Let the SRC deliver it for me". Only rendered when LETTER_CONFIG.srcDeliveryEnabled is true.
 * The letter (with the student's name) is saved only after the consent box is ticked.
 */
export default function SrcDelivery({ input, letter, requireComplete, onSent }) {
  const [open, setOpen] = useState(false)
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | saving | sent | failed

  async function handleSend() {
    if (!requireComplete()) return
    setStatus('saving')
    const saved = await saveSrcLetter(input.fullName, letterAsText(letter))
    setStatus(saved ? 'sent' : 'failed')
    if (saved) {
      recordLetterEvent('src', input)
      onSent()
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={buttonClass('outline')}>
        Let the SRC deliver it for me
      </button>
    )
  }

  if (!storageEnabled) {
    return <p className="text-[15px]">SRC delivery isn&apos;t available right now. Please send by email instead.</p>
  }

  if (status === 'sent') {
    return (
      <p role="status" className="border border-rule-light bg-white p-4 text-[15px]">
        Done. {LETTER_CONFIG.srcDeliveryContactName} will deliver your letter to Rent Control.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-3 border border-rule-light bg-white p-5">
      <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug">
        <input
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 accent-accent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        I agree that my letter, including my name, will be shared with {LETTER_CONFIG.srcDeliveryContactName} to
        deliver to Rent Control.
      </label>
      {status === 'failed' && (
        <p role="alert" className="text-sm text-alert">
          We couldn&apos;t send it just now. Please try again, or send it by email.
        </p>
      )}
      <button
        type="button"
        onClick={handleSend}
        disabled={!consent || status === 'saving'}
        className={buttonClass('solid')}
      >
        {status === 'saving' ? 'Sending…' : 'Send to the SRC'}
      </button>
    </div>
  )
}
