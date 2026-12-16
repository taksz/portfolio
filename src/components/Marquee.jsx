import Tech from './Tech.jsx'
import { marquee } from '../data.js'

// Duas faixas com metades diferentes das ferramentas, repetidas 4x para nunca ficarem vazias.
export default function Marquee() {
  const half = Math.ceil(marquee.length / 2)
  const row = (items, rev) => (
    <div className={`m-track ${rev ? 'rev' : ''}`}>
      {[0, 1, 2, 3].flatMap((c) =>
        items.map(([name, slug]) => (
          <span className="m-item" key={`${c}-${name}`}><Tech slug={slug} name={name} />{name}</span>
        ))
      )}
    </div>
  )
  return (
    <div className="marquee" aria-hidden="true">
      {row(marquee.slice(0, half), false)}
      {row(marquee.slice(half), true)}
    </div>
  )
}
