import { LETTER_CONFIG } from '../config/letter.js'
import { OTHER_HOSTEL, facilityProblems } from '../content/hostels.js'

export const MAX_FEE = 100_000
export const MAX_OTHER_FACILITY_LENGTH = 200
export const MAILTO_SAFE_LENGTH = 1900

/** Empty form state. Every field the letter can use lives here. */
export const emptyLetterInput = {
  hostel: '',
  hostelOther: '',
  roomType: '',
  feeLast: '',
  feeThis: '',
  basis: '', // 'year' | 'semester'
  explained: '', // 'yes' | 'partly' | 'no'
  facilities: [], // ids from facilityProblems
  facilityOther: '',
  fullName: '',
  programme: '',
  level: '',
  contact: '',
}

const numberFormat = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 })
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Accra',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatNumber = (n) => numberFormat.format(n)
export const formatPct = (pct) => `${pct > 0 ? '+' : ''}${pct}%`
export const formatLetterDate = (date) => dateFormat.format(date)

/** "7,000" or "7000.50" -> 7001. Returns null unless 0 < fee < MAX_FEE. */
export function parseFee(value) {
  const cleaned = String(value ?? '').replace(/[\s,]/g, '')
  if (cleaned === '') return null
  const n = Number(cleaned)
  if (!Number.isFinite(n) || n <= 0 || n >= MAX_FEE) return null
  return Math.round(n)
}

/** Yearly fee maths. Semester amounts are doubled. Null until both fees and the basis are valid. */
export function computeFees({ feeLast, feeThis, basis }) {
  const last = parseFee(feeLast)
  const current = parseFee(feeThis)
  if (last === null || current === null || (basis !== 'year' && basis !== 'semester')) return null

  const multiplier = basis === 'semester' ? 2 : 1
  const lastYearly = last * multiplier
  const thisYearly = current * multiplier
  const diff = thisYearly - lastYearly

  return {
    lastYearly,
    thisYearly,
    diff,
    pct: Math.round((diff / lastYearly) * 100),
    increased: diff > 0,
  }
}

export function resolveHostel({ hostel, hostelOther }) {
  return (hostel === OTHER_HOSTEL ? hostelOther : hostel).trim()
}

function facilityList({ facilities, facilityOther }) {
  return facilityProblems
    .filter((p) => facilities.includes(p.id))
    .map((p) => (p.id === 'other' ? facilityOther.trim() : p.label.toLowerCase()))
    .filter(Boolean)
}

const explainedSentences = {
  no: 'This increase was not explained to me before payment.',
  partly: 'This increase was only partly explained to me before payment.',
  yes: '',
}

const or = (value, placeholder) => value.trim() || placeholder

/**
 * The single source of the letter text, used by the preview, email, copy and print.
 * Plain text with line breaks; unfilled fields show as [PLACEHOLDERS].
 */
export function buildLetter(input, { config = LETTER_CONFIG, date = new Date() } = {}) {
  const hostel = or(resolveHostel(input), '[HOSTEL]')
  const name = or(input.fullName, '[YOUR NAME]')
  const level = input.level === 'Postgraduate' ? 'Postgraduate' : `Level ${or(input.level, '[LEVEL]')}`
  const fees = computeFees(input)

  const sender = [
    name,
    `${or(input.programme, '[PROGRAMME]')}, ${level}`,
    'University of Ghana, Legon',
    input.contact.trim(),
  ].filter(Boolean)

  const feeSentences = []
  if (fees && !fees.increased) {
    feeSentences.push(
      `I have been charged GH¢${formatNumber(fees.thisYearly)} for 2026/2027, which I believe is not fair for the condition of the facility.`,
    )
  } else {
    feeSentences.push(
      `I paid GH¢${fees ? formatNumber(fees.lastYearly) : "[LAST YEAR'S FEE]"} for the 2025/2026 academic year and have been charged GH¢${fees ? formatNumber(fees.thisYearly) : "[THIS YEAR'S FEE]"} for 2026/2027, an increase of GH¢${fees ? formatNumber(fees.diff) : '[INCREASE]'} (${fees ? formatPct(fees.pct) : '[%]'}).`,
      explainedSentences[input.explained] ?? '',
    )
  }
  if (config.includeRentCardLine) feeSentences.push('I was also not issued a rent card for this tenancy.')

  const problems = facilityList(input)
  const paragraphs = [
    sender.join('\n'),
    formatLetterDate(date),
    `The Rent Manager\n${config.rentControlOfficeLine}`,
    'Dear Sir/Madam,',
    `REQUEST FOR ASSESSMENT OF HOSTEL FEES: ${hostel.toUpperCase()}, 2026/2027 ACADEMIC YEAR`,
    `I am a student of the University of Ghana and a tenant at ${hostel} (${or(input.roomType, '[ROOM TYPE]')}). I write to respectfully request an assessment of the accommodation fee charged to me for the 2026/2027 academic year, under the Rent Act, 1963 (Act 220).`,
    feeSentences.filter(Boolean).join(' '),
    problems.length > 0 && `I also wish to note the following problems with the facility: ${problems.join(', ')}.`,
    'I therefore request that the Department:\n1. assess whether the fee charged for 2026/2027 is fair and lawful; and\n2. where any part of it is found to be excessive, direct the operator to refund or credit the excess to me.',
    'I will attach copies of my proof of payment and am available to provide any further information or to complete any form the Department requires.',
    'Thank you for your assistance.',
    `Yours faithfully,\n${name}`,
  ]

  return {
    subject: `Request for assessment of hostel fees: ${hostel}, 2026/2027 academic year`,
    body: paragraphs.filter(Boolean).join('\n\n'),
  }
}

/** Subject + body as one block, for copying into email or WhatsApp. */
export const letterAsText = ({ subject, body }) => `Subject: ${subject}\n\n${body}`

/** mailto: link with CRLF line breaks, as RFC 6068 asks for. */
export function buildMailto(to, { subject, body }) {
  const encode = (s) => encodeURIComponent(s.replace(/\r?\n/g, '\r\n'))
  return `mailto:${to}?subject=${encode(subject)}&body=${encode(body)}`
}

export const isMailtoTooLong = (mailto) => mailto.length > MAILTO_SAFE_LENGTH

/** Labels of required fields that are still missing or invalid. Empty when the letter is ready. */
export function missingFields(input) {
  const missing = []
  if (!resolveHostel(input)) missing.push('your hall or hostel')
  if (!input.roomType) missing.push('your room type')
  if (parseFee(input.feeLast) === null) missing.push('your 2025/26 fee')
  if (parseFee(input.feeThis) === null) missing.push('your 2026/27 fee')
  if (!input.basis) missing.push('whether the amounts are per year or per semester')
  if (!input.explained) missing.push('whether the increase was explained')
  if (!input.fullName.trim()) missing.push('your full name')
  if (!input.programme.trim()) missing.push('your programme')
  if (!input.level) missing.push('your level')
  return missing
}
