// Shows the plain-text letter, marking [PLACEHOLDERS] and the bold heading line.
function withPlaceholders(text) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="bg-paper px-0.5 text-ink-muted">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export default function LetterPreview({ letter }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-ink-muted print:hidden">
        <span className="font-semibold text-ink">Subject:</span> {withPlaceholders(letter.subject)}
      </p>
      <article
        aria-label="Your letter"
        className="flex flex-col gap-3 border border-ink bg-white px-5 py-7 font-serif text-[16.5px] leading-[1.6] break-words text-[#1a1a1a] sm:px-10 sm:py-9 print:border-0 print:p-0 print:text-[12pt] print:leading-normal print:text-black"
      >
        {letter.body.split('\n\n').map((paragraph, i) => (
          <p
            key={i}
            className={`whitespace-pre-line ${paragraph.startsWith('REQUEST FOR ASSESSMENT') ? 'font-extrabold' : ''}`}
          >
            {withPlaceholders(paragraph)}
          </p>
        ))}
      </article>
    </div>
  )
}
