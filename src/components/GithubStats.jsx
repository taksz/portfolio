import SectionHeader from './SectionHeader.jsx'

export default function GithubStats({ stats }) {
  const total = stats ? Object.values(stats.langs).reduce((a, b) => a + b, 0) : 0
  const cards = [
    [stats?.repos, 'repositórios'],
    [stats?.followers, 'seguidores'],
    [stats?.since, 'no GitHub desde'],
  ]

  return (
    <section id="github" className="section">
      <div className="wrap">
        <SectionHeader n="04" label="no github">Meu <em>GitHub</em> em números</SectionHeader>
        <div className="gh-grid">
          {cards.map(([v, l], i) => (
            <div className="win stat reveal" key={l} style={{ '--d': `${i * 80}ms` }}>
              <div className="win-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span className="mono">{l}</span></div>
              <strong>{v ?? '–'}</strong>
            </div>
          ))}
          <div className="win langs reveal" style={{ '--d': '240ms' }}>
            <div className="win-bar" aria-hidden="true"><i /><i /><i /><span className="mono">linguagens.json</span></div>
            <div className="langs-body">
              {!stats && <span className="muted mono">carregando…</span>}
              {stats && total === 0 && <span className="muted mono">sem dados de linguagens</span>}
              {stats &&
                Object.entries(stats.langs)
                  .sort((a, b) => b[1] - a[1])
                  .map(([l, n]) => (
                    <div className="lang-row" key={l}>
                      <span>{l}</span>
                      <div className="bar" aria-hidden="true"><i style={{ width: `${(n / total) * 100}%` }} /></div>
                      <span className="mono">{Math.round((n / total) * 100)}%</span>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
