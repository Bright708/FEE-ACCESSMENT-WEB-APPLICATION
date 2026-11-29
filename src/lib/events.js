import { computeFees, resolveHostel } from './letter.js'

/** True when Supabase env vars are set. Checked without loading the Supabase library. */
export const storageEnabled = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
)

const FIELD_LIMITS = { hostel: 80, room_type: 40 }

/**
 * The anonymous row recorded when a letter is sent, copied or printed.
 * Deliberately has no name, programme, contact or free-text facility notes.
 */
export function buildEventRow(action, input) {
  const fees = computeFees(input)
  return {
    action,
    hostel: resolveHostel(input).slice(0, FIELD_LIMITS.hostel) || null,
    room_type: input.roomType.slice(0, FIELD_LIMITS.room_type) || null,
    fee_last_yearly: fees?.lastYearly ?? null,
    fee_this_yearly: fees?.thisYearly ?? null,
    increase_pct: fees?.pct ?? null,
    amount_basis: input.basis || null,
    explained: input.explained || null,
  }
}

// Supabase is loaded only when something is actually saved, keeping the page light.
async function insert(table, row) {
  if (!storageEnabled) return false
  try {
    const { supabase } = await import('./supabase.js')
    const { error } = await supabase.from(table).insert(row)
    if (error) throw error
    return true
  } catch (error) {
    console.warn(`Could not save to ${table}:`, error)
    return false
  }
}

const recordedThisVisit = new Set()

/** Counts each action (email, copy, pdf, src) at most once per page visit. Never throws. */
export function recordLetterEvent(action, input) {
  if (recordedThisVisit.has(action)) return
  recordedThisVisit.add(action)
  insert('letter_events', buildEventRow(action, input))
}

export const saveFollowup = (contact) =>
  insert('followups', { contact: contact.trim().slice(0, 120), consent: true })

export const saveSrcLetter = (fullName, letterBody) =>
  insert('src_letters', { full_name: fullName.trim(), letter_body: letterBody, consent: true })
