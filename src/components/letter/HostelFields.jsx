import { OTHER_HOSTEL, hostelGroups, roomTypes } from '../../content/hostels.js'
import Field, { inputClass } from './Field.jsx'
import FormSection from './FormSection.jsx'

export default function HostelFields({ input, update }) {
  return (
    <FormSection id="section-hostel" title="1. Your hostel">
      <Field label="Hall or hostel">
        <select className={inputClass} value={input.hostel} onChange={(e) => update('hostel', e.target.value)}>
          <option value="">Choose your hall or hostel</option>
          {hostelGroups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.hostels.map((hostel) => (
                <option key={hostel}>{hostel}</option>
              ))}
            </optgroup>
          ))}
          <option value={OTHER_HOSTEL}>Other (type it in)</option>
        </select>
      </Field>

      {input.hostel === OTHER_HOSTEL && (
        <Field label="Name of your hall or hostel">
          <input
            className={inputClass}
            value={input.hostelOther}
            maxLength={80}
            onChange={(e) => update('hostelOther', e.target.value)}
          />
        </Field>
      )}

      <Field label="Room type">
        <select className={inputClass} value={input.roomType} onChange={(e) => update('roomType', e.target.value)}>
          <option value="">Choose your room type</option>
          {roomTypes.map((room) => (
            <option key={room}>{room}</option>
          ))}
        </select>
      </Field>
    </FormSection>
  )
}
