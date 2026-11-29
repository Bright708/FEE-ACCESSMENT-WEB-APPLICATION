export default function FormSection({ id, title, children }) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-4 border-t border-rule-light pt-5 first:border-t-0 first:pt-0"
    >
      <h2 id={id} className="font-serif text-[22px] font-semibold">
        {title}
      </h2>
      {children}
    </section>
  )
}
