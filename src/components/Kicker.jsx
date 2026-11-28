export default function Kicker({ as: Tag = 'p', id, children }) {
  return (
    <Tag id={id} className="text-xs font-bold tracking-[0.12em] text-accent uppercase">
      {children}
    </Tag>
  )
}
