import SectionHeader from './SectionHeader.jsx'
import { about, facts, snapshot } from '../data.js'

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="wrap">
        <SectionHeader n="01" label="sobre">Quem está <em>por trás do código</em></SectionHeader>
        <div className="about-grid">
          <div className="reveal">
            {about.map((t) => <p key={t} className="big">{t}</p>)}
            <div className="facts">
              {facts.map(([a, b]) => (
                <div className="fact spot" key={b}><strong>{a}</strong><span>{b}</span></div>
              ))}
            </div>
          </div>
          <div className="win term big-term reveal" style={{ '--d': '120ms' }}>
            <div className="win-bar" aria-hidden="true"><i /><i /><i /><span className="mono">snapshot.txt</span></div>
            <dl className="win-body mono">
              {snapshot.map(([k, v]) => (
                <div key={k}><dt>{k.padEnd(6, ' ')}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
