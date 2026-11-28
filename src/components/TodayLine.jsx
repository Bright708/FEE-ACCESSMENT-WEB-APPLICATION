import { useState } from 'react'

const TIME_ZONE = 'Africa/Accra'

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const isoFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })

// "Saturday, 28 November 2026", built from parts so the comma does not depend
// on the browser's locale data.
function formatToday(date) {
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]))
  return `${parts.weekday}, ${parts.day} ${parts.month} ${parts.year}`
}

export default function TodayLine() {
  const [now] = useState(() => new Date())

  return (
    <p>
      <time dateTime={isoFormatter.format(now)}>{formatToday(now)}</time> · Legon
    </p>
  )
}
