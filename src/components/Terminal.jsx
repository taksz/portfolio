import { useEffect, useState } from 'react'

const LINES = [
  ['$', 'whoami'],
  ['out', 'arthur · dados, automação, python'],
  ['$', 'status'],
  ['out', 'buscando 1º estágio'],
]
const TOTAL = LINES.reduce((n, [, t]) => n + t.length, 0)
const SPEED = 32 // ms por letra

// Janela de terminal que digita os comandos sozinha.
export default function Terminal() {
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    if (typed >= TOTAL) return
    const id = setTimeout(() => setTyped((n) => n + 1), SPEED)
    return () => clearTimeout(id)
  }, [typed])

  let left = typed
  const shown = LINES.map(([kind, text]) => {
    const part = text.slice(0, Math.max(0, left))
    left -= text.length
    return [kind, part, part.length === text.length]
  })
  const current = shown.findIndex(([, , done]) => !done)
  const last = current === -1 ? LINES.length - 1 : current

  return (
    <div className="win term float-a" aria-hidden="true">
      <div className="win-bar"><i /><i /><i /><span className="mono">~/arthur</span></div>
      <div className="win-body mono">
        {shown.slice(0, last + 1).map(([kind, part], i) => (
          <div key={i} className={kind === 'out' ? 'out' : undefined}>
            {kind === '$' && <b>$</b>}
            {kind === '$' && ' '}
            {part}
            {i === last && <span className="caret" />}
          </div>
        ))}
      </div>
    </div>
  )
}
