export default function SectionHeader({ n, label, children }) {
  return (
    <header className="sec-head reveal">
      <span className="mono sec-index">{n} / {label}</span>
      <h2>{children}</h2>
    </header>
  )
}
