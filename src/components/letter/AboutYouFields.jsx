import { levels } from '../../content/hostels.js'
import Field, { inputClass } from './Field.jsx'
import FormSection from './FormSection.jsx'

export default function AboutYouFields({ input, update }) {
  return (
    <FormSection id="section-about" title="4. About you">
      <p className="border-l-2 border-accent pl-3 text-[15px] text-ink-soft">
        These details go only into your letter. We never store them.
      </p>
      <Field label="Full name">
        <input
          className={inputClass}
          autoComplete="name"
          value={input.fullName}
          maxLength={120}
          onChange={(e) => update('fullName', e.target.value)}
        />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Field label="Programme" className="flex-[2_1_200px]">
          <input
            className={inputClass}
            placeholder="e.g. BSc Computer Science"
            value={input.programme}
            maxLength={120}
            onChange={(e) => update('programme', e.target.value)}
          />
        </Field>
        <Field label="Level" className="flex-[1_1_120px]">
          <select className={inputClass} value={input.level} onChange={(e) => update('level', e.target.value)}>
            <option value="">Choose</option>
            {levels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Phone or email (optional)" hint="So Rent Control can reach you about your request.">
        <input
          className={inputClass}
          value={input.contact}
          maxLength={120}
          onChange={(e) => update('contact', e.target.value)}
        />
      </Field>
    </FormSection>
  )
}
