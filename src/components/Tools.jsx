import SectionHeader from './SectionHeader.jsx'
import Tech from './Tech.jsx'
import { tools } from '../data.js'

export default function Tools() {
  return (
    <section id="ferramentas" className="section">
      <div className="wrap">
        <SectionHeader n="03" label="ferramentas">Ferramentas <em>que eu uso</em></SectionHeader>
        <div className="tool-groups">
          {tools.map(([group, items], g) => (
            <div className="tool-group spot reveal" key={group} style={{ '--d': `${g * 80}ms` }}>
              <h3 className="mono">{group}</h3>
              <ul className="tiles">
                {items.map(([name, slug], i) => (
                  <li className="tile" key={name} style={{ '--f': `${(i * 0.5) % 3}s` }}>
                    <Tech slug={slug} name={name} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
