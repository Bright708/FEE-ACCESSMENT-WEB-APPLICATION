import { describe, expect, it } from 'vitest'
import { LETTER_CONFIG } from '../config/letter.js'
import { buildEventRow } from './events.js'
import {
  buildLetter,
  buildMailto,
  computeFees,
  emptyLetterInput,
  formatPct,
  isMailtoTooLong,
  letterAsText,
  missingFields,
  parseFee,
} from './letter.js'

const DATE = new Date('2026-11-30T09:00:00Z')

const filled = {
  ...emptyLetterInput,
  hostel: 'Jean Nelson Aka Hall',
  roomType: '4 in a room',
  feeLast: '7,000',
  feeThis: '8050',
  basis: 'year',
  explained: 'no',
  fullName: 'Ama Mensah',
  programme: 'BSc Computer Science',
  level: '300',
  contact: '024 000 0000',
}

const letter = (overrides = {}, config = LETTER_CONFIG) =>
  buildLetter({ ...filled, ...overrides }, { config, date: DATE })

describe('parseFee', () => {
  it('accepts commas and spaces', () => {
    expect(parseFee('7,000')).toBe(7000)
    expect(parseFee(' 8 050 ')).toBe(8050)
  })

  it('rejects empty, zero, negative, non-numbers and amounts of 100,000 or more', () => {
    for (const bad of ['', '0', '-5', 'abc', '100000', '250000']) expect(parseFee(bad)).toBeNull()
    expect(parseFee('99999')).toBe(99999)
  })
})

describe('computeFees', () => {
  it('calculates the yearly increase and a rounded percentage', () => {
    expect(computeFees({ feeLast: '7000', feeThis: '8050', basis: 'year' })).toEqual({
      lastYearly: 7000,
      thisYearly: 8050,
      diff: 1050,
      pct: 15,
      increased: true,
    })
  })

  it('doubles semester amounts', () => {
    const fees = computeFees({ feeLast: '3500', feeThis: '4025', basis: 'semester' })
    expect(fees).toMatchObject({ lastYearly: 7000, thisYearly: 8050, diff: 1050, pct: 15 })
  })

  it('marks no increase when the fee stayed the same or went down', () => {
    expect(computeFees({ feeLast: '7000', feeThis: '7000', basis: 'year' }).increased).toBe(false)
    expect(computeFees({ feeLast: '7000', feeThis: '6000', basis: 'year' })).toMatchObject({
      increased: false,
      pct: -14,
    })
  })

  it('returns null until both fees and the basis are valid', () => {
    expect(computeFees({ feeLast: '7000', feeThis: '8050', basis: '' })).toBeNull()
    expect(computeFees({ feeLast: '', feeThis: '8050', basis: 'year' })).toBeNull()
  })
})

describe('formatPct', () => {
  it('adds a plus sign only when positive', () => {
    expect(formatPct(15)).toBe('+15%')
    expect(formatPct(0)).toBe('0%')
    expect(formatPct(-3)).toBe('-3%')
  })
})

describe('buildLetter', () => {
  it('builds the subject from the hostel', () => {
    expect(letter().subject).toBe(
      'Request for assessment of hostel fees: Jean Nelson Aka Hall, 2026/2027 academic year',
    )
  })

  it('writes the full letter with formatted numbers', () => {
    const { body } = letter()
    expect(body).toMatch(
      /^Ama Mensah\nBSc Computer Science, Level 300\nUniversity of Ghana, Legon\n024 000 0000\n\n30 November 2026\n\nThe Rent Manager\nRent Control Department, Accra\n\nDear Sir\/Madam,/,
    )
    expect(body).toContain('REQUEST FOR ASSESSMENT OF HOSTEL FEES: JEAN NELSON AKA HALL, 2026/2027 ACADEMIC YEAR')
    expect(body).toContain('a tenant at Jean Nelson Aka Hall (4 in a room)')
    expect(body).toContain(
      'I paid GH¢7,000 for the 2025/2026 academic year and have been charged GH¢8,050 for 2026/2027, an increase of GH¢1,050 (+15%).',
    )
    expect(body).toMatch(/Yours faithfully,\nAma Mensah$/)
  })

  it('shows semester fees as yearly amounts', () => {
    const { body } = letter({ feeLast: '3500', feeThis: '4025', basis: 'semester' })
    expect(body).toContain('I paid GH¢7,000')
    expect(body).toContain('GH¢8,050 for 2026/2027')
  })

  it('uses the no-increase wording when the fee did not go up', () => {
    const { body } = letter({ feeThis: '7000' })
    expect(body).toContain(
      'I have been charged GH¢7,000 for 2026/2027, which I believe is not fair for the condition of the facility.',
    )
    expect(body).not.toContain('an increase of')
    expect(body).not.toContain('explained')
  })

  it('writes the right sentence for each "explained" answer', () => {
    expect(letter({ explained: 'no' }).body).toContain('This increase was not explained to me before payment.')
    expect(letter({ explained: 'partly' }).body).toContain(
      'This increase was only partly explained to me before payment.',
    )
    expect(letter({ explained: 'yes' }).body).not.toContain('explained to me')
  })

  it('includes the rent card sentence only when the setting is on', () => {
    const sentence = 'I was also not issued a rent card for this tenancy.'
    expect(letter({}, { ...LETTER_CONFIG, includeRentCardLine: true }).body).toContain(sentence)
    expect(letter({}, { ...LETTER_CONFIG, includeRentCardLine: false }).body).not.toContain(sentence)
  })

  it('lists ticked facility problems, including the "other" text', () => {
    const { body } = letter({ facilities: ['hot', 'water', 'other'], facilityOther: 'no lighting in corridors' })
    expect(body).toContain(
      'I also wish to note the following problems with the facility: rooms too hot, water shortages, no lighting in corridors.',
    )
    expect(letter().body).not.toContain('problems with the facility')
  })

  it('shows placeholders for anything not filled in', () => {
    const { subject, body } = buildLetter(emptyLetterInput, { date: DATE })
    expect(subject).toContain('[HOSTEL]')
    for (const placeholder of [
      '[YOUR NAME]',
      '[PROGRAMME], Level [LEVEL]',
      '[ROOM TYPE]',
      "GH¢[LAST YEAR'S FEE]",
      "GH¢[THIS YEAR'S FEE]",
      'GH¢[INCREASE] ([%])',
    ]) {
      expect(body).toContain(placeholder)
    }
  })

  it('uses the typed name for "Other" hostels and leaves out an empty contact line', () => {
    const { body } = letter({ hostel: 'Other', hostelOther: 'Bani Annex', contact: '' })
    expect(body).toContain('tenant at Bani Annex (4 in a room)')
    expect(body).toMatch(/University of Ghana, Legon\n\n30 November 2026/)
  })

  it('writes "Postgraduate" without "Level"', () => {
    expect(letter({ level: 'Postgraduate' }).body).toContain('BSc Computer Science, Postgraduate')
  })
})

describe('buildMailto', () => {
  it('fills To, Subject and Body with encoded text and CRLF line breaks', () => {
    const mailto = buildMailto('rent@example.com', { subject: 'Fees: Volta Hall', body: 'Line one\nLine & two' })
    expect(mailto).toBe('mailto:rent@example.com?subject=Fees%3A%20Volta%20Hall&body=Line%20one%0D%0ALine%20%26%20two')
  })

  it('round-trips the full letter', () => {
    const full = letter()
    const url = new URL(buildMailto(LETTER_CONFIG.rentControlEmail, full))
    expect(url.pathname).toBe(LETTER_CONFIG.rentControlEmail)
    expect(decodeURIComponent(url.search.split('&body=')[1])).toBe(full.body.replace(/\n/g, '\r\n'))
  })

  it('flags links over 1,900 characters as too long', () => {
    const to = LETTER_CONFIG.rentControlEmail
    expect(isMailtoTooLong(buildMailto(to, letter({ contact: '' })))).toBe(false)
    const long = letter({ facilities: ['hot', 'water', 'ventilation'], facilityOther: 'no lighting in corridors' })
    expect(isMailtoTooLong(buildMailto(to, long))).toBe(true)
  })
})

describe('letterAsText', () => {
  it('puts the subject above the body', () => {
    expect(letterAsText({ subject: 'S', body: 'B' })).toBe('Subject: S\n\nB')
  })
})

describe('missingFields', () => {
  it('is empty for a complete form and lists what is missing otherwise', () => {
    expect(missingFields(filled)).toEqual([])
    expect(missingFields({ ...filled, fullName: ' ', basis: '', feeThis: '0' })).toEqual([
      'your 2026/27 fee',
      'whether the amounts are per year or per semester',
      'your full name',
    ])
  })

  it('does not require the optional contact', () => {
    expect(missingFields({ ...filled, contact: '' })).toEqual([])
  })
})

describe('buildEventRow', () => {
  it('records only anonymous fields', () => {
    const row = buildEventRow('email', { ...filled, facilities: ['other'], facilityOther: 'my room 12B' })
    expect(row).toEqual({
      action: 'email',
      hostel: 'Jean Nelson Aka Hall',
      room_type: '4 in a room',
      fee_last_yearly: 7000,
      fee_this_yearly: 8050,
      increase_pct: 15,
      amount_basis: 'year',
      explained: 'no',
    })
    expect(JSON.stringify(row)).not.toMatch(/Ama|Mensah|Computer|024|12B/)
  })
})
