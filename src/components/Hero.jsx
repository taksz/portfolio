import { LINKS, status, proof } from '../data.js'
import Terminal from './Terminal.jsx'

const WAVE = 'M0 100 C240 20 480 180 720 100 C960 20 1200 180 1440 100 C1680 20 1920 180 2160 100 C2400 20 2640 180 2880 100 V300 H0 Z'

export default function Hero({ stats }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="grid" />
        <svg className="waves" viewBox="0 0 1440 300" preserveAspectRatio="none">
          <g className="w1"><path d={WAVE} fill="rgba(79,163,224,0.20)" /></g>
          <g className="w2"><path d={WAVE} fill="rgba(79,163,224,0.13)" /></g>
          <g className="w3"><path d={WAVE} fill="#0d1117" /></g>
        </svg>
      </div>

      <div className="wrap hero-grid">
        <div>
          <p className="chip reveal"><span className="pulse" aria-hidden="true" />{status.looking}</p>
          <h1 className="reveal" style={{ '--d': '80ms' }}>
            Arthur{' '}<br /><span className="grad">Gomes</span>
          </h1>
          <p className="tagline mono reveal" style={{ '--d': '140ms' }}>Dados • Automação • Python</p>
          <p className="lead reveal" style={{ '--d': '200ms' }}>
            {status.role} na UDF, em Brasília. Transformo dado bagunçado em algo útil: um alerta, um painel, uma API.
          </p>
          <div className="actions reveal" style={{ '--d': '260ms' }}>
            <a href="#projetos" className="btn btn-primary">Ver projetos</a>
            <a href={LINKS.linkedin} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={LINKS.github} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <ul className="proof reveal" style={{ '--d': '320ms' }}>
            {proof.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

        <div className="portrait reveal" style={{ '--d': '160ms' }}>
          <div className="ring-frame">
            <img src={`${import.meta.env.BASE_URL}foto.jpg`} alt="Foto de Arthur Gomes" width="360" height="360" fetchPriority="high" />
          </div>
          <Terminal />
          <div className="win chip-win float-b mono"><span className="dot-live" aria-hidden="true" />{status.school}</div>
          <div className="win chip-win float-c mono">{stats ? stats.repos : '–'} repositórios</div>
        </div>
      </div>
    </section>
  )
}
