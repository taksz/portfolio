import { useEffect, useState } from 'react'
import { LINKS } from '../data.js'

export const NAV = [
  ['inicio', 'Início'],
  ['sobre', 'Sobre'],
  ['projetos', 'Projetos'],
  ['ferramentas', 'Ferramentas'],
  ['github', 'GitHub'],
  ['contato', 'Contato'],
]

export default function Nav({ active }) {
  const [open, setOpen] = useState(false)

  // Esc fecha o menu do celular
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav-shell">
      <nav className="nav glass" aria-label="Seções do site">
        <a href="#inicio" className="logo" aria-label="Arthur Gomes, voltar ao início">
          <span className="logo-mark" aria-hidden="true">AG</span>
          <span>Arthur<em>.</em></span>
        </a>
        <ul id="menu" className={`nav-links ${open ? 'open' : ''}`}>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="nav-cta" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <button className="burger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </nav>
    </header>
  )
}
