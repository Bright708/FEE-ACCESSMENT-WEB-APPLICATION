import { useState } from 'react'
import { saveFollowup } from '../../lib/events.js'
import { buttonClass } from '../buttonClass.js'
import Field, { inputClass } from './Field.jsx'

/** Optional, dismissible: leave a contact to be asked once whether Rent Control replied. */
export default function FollowupBox({ onDismiss }) {
  const [contact, setContact] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | saving | saved | failed

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('saving')
    setStatus((await saveFollowup(contact)) ? 'saved' : 'failed')
  }

  if (status === 'saved') {
    return (
      <p role="status" className="border border-rule-light bg-white p-4 text-[15px]">
        Thank you. We&apos;ll message you once, in about two weeks.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 border border-rule-light bg-white p-5">
      <p className="text-[15px] leading-snug">
        Want to tell us later if Rent Control replied? Leave a WhatsApp number or email. We&apos;ll message you once
        in two weeks, nothing else.
      </p>
      <Field label="WhatsApp number or email">
        <input
          className={inputClass}
          value={contact}
          maxLength={120}
          onChange={(e) => setContact(e.target.value)}
        />
      </Field>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
        <input
          type="checkbox"
          className="size-5 shrink-0 accent-accent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        I agree to be contacted once about my letter.
      </label>
      {status === 'failed' && (
        <p role="alert" className="text-sm text-alert">
          We couldn&apos;t save that just now. Your letter is not affected.
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className={buttonClass('solid')}
          disabled={!consent || contact.trim().length < 3 || status === 'saving'}
        >
          {status === 'saving' ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onDismiss} className={buttonClass('outline')}>
          No thanks
        </button>
      </div>
    </form>
  )
}
