import SectionHeader from './SectionHeader.jsx'
import { LINKS } from '../data.js'

export default function Contact() {
  return (
    <section id="contato" className="section">
      <div className="wrap">
        <SectionHeader n="05" label="contato">Vamos <em>conversar?</em></SectionHeader>
        <div className="cta spot reveal">
          <p>Procuro meu primeiro estágio. Se tem uma vaga em dados, automação ou Python, me chama.</p>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${LINKS.email}`}>Enviar e-mail</a>
            <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div>
    </section>
  )
}
