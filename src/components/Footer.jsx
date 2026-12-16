import { LINKS } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Arthur Gomes</span>
      <span className="foot-links mono">
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${LINKS.email}`}>E-mail</a>
      </span>
    </footer>
  )
}
