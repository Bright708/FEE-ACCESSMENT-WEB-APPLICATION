/** A radio group drawn as square toggle buttons. Keyboard and screen readers get real radios. */
export default function ChoiceButtons({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="inline-flex min-h-11 cursor-pointer items-center border-[1.5px] border-ink-muted bg-white px-4 text-sm has-checked:border-accent has-checked:bg-accent has-checked:font-bold has-checked:text-paper has-focus-visible:outline-[3px] has-focus-visible:outline-offset-[3px] has-focus-visible:outline-accent has-focus-visible:outline-solid"
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
