import { computeFees, formatNumber, formatPct, parseFee } from '../../lib/letter.js'
import ChoiceButtons from './ChoiceButtons.jsx'
import Field, { inputClass } from './Field.jsx'
import FormSection from './FormSection.jsx'

const basisOptions = [
  { value: 'year', label: 'academic year' },
  { value: 'semester', label: 'semester' },
]

function feeError(value) {
  return value.trim() !== '' && parseFee(value) === null ? 'Enter an amount between 1 and 99,999.' : null
}

function FeeInput({ label, value, onChange }) {
  return (
    <Field label={label} error={feeError(value)} className="flex-[1_1_140px]">
      <input
        className={`${inputClass} font-mono`}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="e.g. 7,000"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  )
}

export default function FeeFields({ input, update }) {
  const fees = computeFees(input)

  return (
    <FormSection id="section-fees" title="2. What you paid">
      <div className="flex flex-wrap gap-3">
        <FeeInput label="2025/26 (GH¢)" value={input.feeLast} onChange={(v) => update('feeLast', v)} />
        <FeeInput label="2026/27 (GH¢)" value={input.feeThis} onChange={(v) => update('feeThis', v)} />
      </div>

      <ChoiceButtons
        legend="These amounts are per"
        name="basis"
        options={basisOptions}
        value={input.basis}
        onChange={(v) => update('basis', v)}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-ink pt-4 font-mono">
        <span className="text-sm">Yearly increase</span>
        <span className="text-2xl text-accent sm:text-[28px]" aria-live="polite">
          {fees ? `GH¢${formatNumber(fees.diff)} (${formatPct(fees.pct)})` : '—'}
        </span>
      </div>
      {!fees && (
        <p className="text-sm text-ink-muted">Enter both fees and choose year or semester to see the yearly increase.</p>
      )}
      {fees && input.basis === 'semester' && (
        <p className="text-sm text-ink-muted">
          Semester amounts are doubled: GH¢{formatNumber(fees.lastYearly)} → GH¢{formatNumber(fees.thisYearly)} a year.
        </p>
      )}
      {fees && !fees.increased && (
        <p className="border-l-2 border-accent pl-3 text-[15px] text-ink-soft">
          Your fee didn&apos;t go up. You can still ask for an assessment if you think it&apos;s unfair.
        </p>
      )}
    </FormSection>
  )
}
