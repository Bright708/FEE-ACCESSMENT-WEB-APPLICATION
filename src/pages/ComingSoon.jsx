export default function ComingSoon({ title, status = 'Coming soon.' }) {
  return (
    <main className="py-10">
      <h1 className="font-serif text-[clamp(2rem,6vw,2.75rem)] leading-tight font-extrabold">{title}</h1>
      <p className="mt-3 font-serif text-xl text-ink-soft">{status}</p>
    </main>
  )
}
