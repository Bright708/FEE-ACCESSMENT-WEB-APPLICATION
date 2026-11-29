import { facilityProblems } from '../../content/hostels.js'
import { MAX_OTHER_FACILITY_LENGTH } from '../../lib/letter.js'
import ChoiceButtons from './ChoiceButtons.jsx'
import Field, { inputClass } from './Field.jsx'
import FormSection from './FormSection.jsx'

const explainedOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'partly', label: 'Partly' },
  { value: 'no', label: 'No' },
]

export default function QuestionFields({ input, update }) {
  function toggleFacility(id) {
    const next = input.facilities.includes(id)
      ? input.facilities.filter((f) => f !== id)
      : [...input.facilities, id]
    update('facilities', next)
  }

  return (
    <FormSection id="section-questions" title="3. Questions">
      <ChoiceButtons
        legend="Was the increase explained before you paid?"
        name="explained"
        options={explainedOptions}
        value={input.explained}
        onChange={(v) => update('explained', v)}
      />

      <fieldset>
        <legend className="mb-1 text-sm font-semibold">
          Problems with the facility <span className="font-normal text-ink-muted">(optional)</span>
        </legend>
        <div className="grid sm:grid-cols-2">
          {facilityProblems.map((problem) => (
            <label key={problem.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-accent"
                checked={input.facilities.includes(problem.id)}
                onChange={() => toggleFacility(problem.id)}
              />
              {problem.label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.facilities.includes('other') && (
        <Field
          label="Describe the other problem"
          hint={`${input.facilityOther.length}/${MAX_OTHER_FACILITY_LENGTH} characters`}
        >
          <input
            className={inputClass}
            value={input.facilityOther}
            maxLength={MAX_OTHER_FACILITY_LENGTH}
            onChange={(e) => update('facilityOther', e.target.value)}
          />
        </Field>
      )}
    </FormSection>
  )
}
