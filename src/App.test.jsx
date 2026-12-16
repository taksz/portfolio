import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, within, waitFor, fireEvent } from '@testing-library/react'
import App from './App.jsx'

const USER = { login: 'taksz', public_repos: 8, followers: 4, created_at: '2025-03-12T22:43:48Z' }
const REPOS = [
  { language: 'Python', fork: false },
  { language: 'Python', fork: false },
  { language: 'JavaScript', fork: false },
  { language: 'Go', fork: true },
]

const mockApi = () =>
  vi.stubGlobal('fetch', vi.fn((url) =>
    Promise.resolve({ json: () => Promise.resolve(String(url).includes('/repos') ? REPOS : USER) })
  ))

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  mockApi()
})

describe('App — conteúdo e links', () => {
  it('mostra o nome no título principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Arthur Gomes')
  })

  it('tem links corretos de LinkedIn, GitHub e e-mail', () => {
    render(<App />)
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toContain('https://www.linkedin.com/in/arthur-gomes-822313446')
    expect(hrefs).toContain('https://github.com/taksz')
    expect(hrefs.some((h) => h.startsWith('mailto:'))).toBe(true)
  })

  it('links externos abrem em nova aba com rel seguro', () => {
    render(<App />)
    const externos = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('http'))
    expect(externos.length).toBeGreaterThan(5)
    externos.forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a.getAttribute('rel')).toContain('noopener')
    })
  })

  it('lista os 9 projetos mais o cartão "Tem mais no GitHub"', () => {
    render(<App />)
    const secao = document.getElementById('projetos')
    expect(within(secao).getAllByRole('article')).toHaveLength(10)
    expect(within(secao).getByText('Tem mais no GitHub')).toBeInTheDocument()
  })

  it('5 projetos têm botão "Demo ao vivo"', () => {
    render(<App />)
    expect(screen.getAllByRole('link', { name: /demo ao vivo/i })).toHaveLength(5)
  })

  it('menu aponta para as 6 seções que existem na página', () => {
    render(<App />)
    const nav = screen.getAllByRole('navigation')[0]
    const ids = [...new Set(within(nav).getAllByRole('link').map((a) => a.getAttribute('href')).filter((h) => h.startsWith('#')))]
    expect(ids).toHaveLength(6)
    ids.forEach((h) => expect(document.getElementById(h.slice(1))).not.toBeNull())
  })

  it('foto tem texto alternativo', () => {
    render(<App />)
    expect(screen.getByAltText('Foto de Arthur Gomes')).toBeInTheDocument()
  })
})

describe('A — melhorias novas', () => {
  it('tem link "Pular para o conteúdo" que leva ao <main>', () => {
    render(<App />)
    const pular = screen.getByRole('link', { name: /pular para o conteúdo/i })
    const alvo = pular.getAttribute('href').slice(1)
    expect(document.getElementById(alvo)?.tagName).toBe('MAIN')
  })

  it('avisa que pode demorar só nas 3 demos do servidor gratuito', () => {
    render(<App />)
    expect(screen.getAllByText(/pode levar até 1 min/i)).toHaveLength(3)
  })

  it('não carrega ícones de site externo (usa os do próprio projeto)', () => {
    const { container } = render(<App />)
    const srcs = [...container.querySelectorAll('img')].map((i) => i.getAttribute('src'))
    expect(srcs.length).toBeGreaterThan(10)
    srcs.forEach((s) => expect(s).not.toMatch(/simpleicons/))
  })

  it('guarda os números do GitHub e não chama a API de novo dentro de 1 hora', async () => {
    const { unmount } = render(<App />)
    await waitFor(() => expect(screen.getByText('2025')).toBeInTheDocument())
    unmount()
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)
    render(<App />)
    expect(screen.getByText('2025')).toBeInTheDocument()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('cache com mais de 1 hora é ignorado e a API é chamada de novo', async () => {
    localStorage.setItem('gh-stats-v1', JSON.stringify({ at: Date.now() - 2 * 3600e3, data: { repos: 1, followers: 1, since: 1999, langs: {} } }))
    render(<App />)
    await waitFor(() => expect(screen.getByText('2025')).toBeInTheDocument())
    expect(screen.queryByText('1999')).not.toBeInTheDocument()
  })
})

describe('Direção 1 — lapidar', () => {
  it('topo mostra a faixa de provas logo de cara', () => {
    render(<App />)
    const faixa = document.querySelector('#inicio .proof')
    expect(within(faixa).getByText(/5 demos no ar/i)).toBeInTheDocument()
    expect(within(faixa).getByText(/testes com pytest/i)).toBeInTheDocument()
    expect(within(faixa).getByText(/6º semestre/i)).toBeInTheDocument()
  })

  it('não tem mais as bolhas de luz decorativas', () => {
    const { container } = render(<App />)
    expect(container.querySelector('.orb')).toBeNull()
  })

  it('projetos com demo têm selo "No ar" e captura de tela da demo', () => {
    render(<App />)
    const secao = document.getElementById('projetos')
    expect(within(secao).getAllByText('No ar')).toHaveLength(5)
    const capturas = within(secao).getAllByAltText(/captura da demo/i)
    expect(capturas).toHaveLength(5)
    capturas.forEach((img) => expect(img.getAttribute('src')).toMatch(/shots\/.+\.(webp|jpg|png)$/))
  })

  it('terminal do topo digita sozinho até mostrar o status', async () => {
    const { container } = render(<App />)
    const corpo = container.querySelector('.hero .term .win-body')
    expect(corpo.textContent).not.toContain('buscando 1º estágio')
    await waitFor(() => expect(corpo.textContent).toContain('buscando 1º estágio'), { timeout: 5000 })
  })
})

describe('Revisão — robustez e acessibilidade', () => {
  it('cache em formato errado não quebra a página e busca de novo', async () => {
    localStorage.setItem('gh-stats-v1', JSON.stringify({ at: Date.now(), data: { repos: 1 } }))
    render(<App />)
    await waitFor(() => expect(screen.getByText('2025')).toBeInTheDocument())
  })

  it('cache com data no futuro (relógio errado) é ignorado', async () => {
    localStorage.setItem('gh-stats-v1', JSON.stringify({ at: Date.now() + 9e9, data: { repos: 1, followers: 1, since: 1999, langs: {} } }))
    render(<App />)
    await waitFor(() => expect(screen.getByText('2025')).toBeInTheDocument())
    expect(screen.queryByText('1999')).not.toBeInTheDocument()
  })

  it('navegador sem armazenamento (modo privado) não quebra', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('bloqueado') })
    render(<App />)
    await waitFor(() => expect(screen.getByText('2025')).toBeInTheDocument())
  })

  it('menu do celular abre no botão e fecha com Esc', () => {
    render(<App />)
    const botao = screen.getByRole('button', { name: /abrir menu/i })
    fireEvent.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(botao).toHaveAccessibleName(/fechar menu/i)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(botao).toHaveAttribute('aria-expanded', 'false')
  })

  it('seção ativa do menu usa aria-current="location"', () => {
    render(<App />)
    const atual = document.querySelector('.nav-links [aria-current]')
    expect(atual).toHaveAttribute('aria-current', 'location')
  })

  it('se um ícone não carregar, mostra a inicial no lugar', () => {
    const { container } = render(<App />)
    const img = container.querySelector('.tile img')
    fireEvent.error(img)
    expect(container.querySelector('.tile .fallback')).toBeInTheDocument()
  })

  it('sem nenhuma linguagem, mostra "sem dados" em vez de quadro vazio', async () => {
    vi.stubGlobal('fetch', vi.fn((url) =>
      Promise.resolve({ json: () => Promise.resolve(String(url).includes('/repos') ? [{ language: null, fork: false }] : USER) })
    ))
    render(<App />)
    await waitFor(() => expect(screen.getByText(/sem dados/i)).toBeInTheDocument())
  })
})

describe('App — números do GitHub', () => {
  it('mostra repositórios, seguidores e ano vindos da API', async () => {
    render(<App />)
    const secao = document.getElementById('github')
    await waitFor(() => expect(within(secao).getByText('2025')).toBeInTheDocument())
    expect(within(secao).getByText('8')).toBeInTheDocument()
    expect(within(secao).getByText('4')).toBeInTheDocument()
  })

  it('calcula linguagens ignorando forks (Python 67%, JavaScript 33%)', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText('67%')).toBeInTheDocument())
    expect(screen.getByText('33%')).toBeInTheDocument()
    expect(screen.queryByText('Go')).not.toBeInTheDocument()
  })

  it('se a API falhar, o site continua funcionando com "–"', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))))
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    await new Promise((r) => setTimeout(r, 20))
    const secao = document.getElementById('github')
    expect(within(secao).getAllByText('–').length).toBeGreaterThan(0)
  })
})
