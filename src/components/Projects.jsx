import SectionHeader from './SectionHeader.jsx'
import Tech from './Tech.jsx'
import { LINKS, projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="wrap">
        <SectionHeader n="02" label="projetos">Projetos <em>que funcionam</em></SectionHeader>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <article className="proj spot reveal" key={p.name} style={{ '--d': `${(i % 3) * 70}ms` }}>
              <div className="win-bar">
                <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
                <span className="mono">{p.file}</span>
                {p.demo && <span className="live">No ar</span>}
              </div>
              {p.shot ? (
                <div className="proj-shot">
                  <img src={`${import.meta.env.BASE_URL}${p.shot}`} alt={`Captura da demo: ${p.name}`} width="640" height="360" loading="lazy" />
                </div>
              ) : (
                <div className="proj-art" aria-hidden="true">
                  <Tech slug={p.icon} name={p.name} />
                  <span className="art-ring" />
                </div>
              )}
              <div className="proj-body">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="proj-links">
                  {p.demo && (
                    <a className="btn btn-primary btn-live" href={p.demo} target="_blank" rel="noopener noreferrer">Demo ao vivo ↗</a>
                  )}
                  <a className="btn btn-ghost" href={p.code} target="_blank" rel="noopener noreferrer">Código</a>
                </div>
                {p.sleeps && <p className="demo-note">Servidor gratuito: pode levar até 1 min para abrir.</p>}
              </div>
            </article>
          ))}
          <article className="proj more spot reveal">
            <h3>Tem mais no GitHub</h3>
            <p>Estudos, atividades da faculdade e os projetos de dados, todos abertos.</p>
            <a className="btn btn-primary" href={LINKS.github} target="_blank" rel="noopener noreferrer">Ver meu GitHub ↗</a>
          </article>
        </div>
      </div>
    </section>
  )
}
