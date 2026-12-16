import { describe, it, expect } from 'vitest'
import { LINKS, projects, tools, marquee, snapshot, proof } from './data.js'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

describe('cores', () => {
  const css = readFileSync(resolve(__dirname, 'styles.css'), 'utf8')
  it('não usa mais o amarelo e tem o token --live', () => {
    expect(css).not.toMatch(/amber|#f5b544|245,\s*181,\s*68/i)
    expect(css).toMatch(/--live:\s*#[0-9a-f]{6}/i)
  })
})

describe('dados do portfólio', () => {
  it('links principais são https/mailto válidos', () => {
    expect(LINKS.github).toBe('https://github.com/taksz')
    expect(LINKS.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/.+/)
    expect(LINKS.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
  })

  it('tem 9 projetos, todos com nome, texto, stack e link de código', () => {
    expect(projects).toHaveLength(9)
    for (const p of projects) {
      expect(p.name).toBeTruthy()
      expect(p.text.length).toBeGreaterThan(20)
      expect(p.stack.length).toBeGreaterThan(0)
      expect(p.code).toMatch(/^https:\/\/github\.com\/taksz\//)
    }
  })

  it('5 projetos têm demo https, cada um com captura de tela', () => {
    const demos = projects.filter((p) => p.demo)
    expect(demos).toHaveLength(5)
    demos.forEach((p) => {
      expect(p.demo).toMatch(/^https:\/\//)
      expect(p.shot).toMatch(/^shots\/.+\.jpg$/)
    })
  })

  it('inclui as demos novas Gastos do DF e Radar de vagas', () => {
    const demos = projects.map((p) => p.demo)
    expect(demos).toContain('https://taksz.github.io/gastos-df/')
    expect(demos).toContain('https://taksz.github.io/radar-vagas/')
  })

  it('só as demos do Render são marcadas como lentas para abrir', () => {
    projects.forEach((p) => expect(Boolean(p.sleeps)).toBe(Boolean(p.demo?.includes('onrender.com'))))
  })

  it('faixa de provas conta as demos de verdade', () => {
    expect(proof[0]).toBe(`${projects.filter((p) => p.demo).length} demos no ar`)
  })

  it('nomes de projeto não se repetem', () => {
    const nomes = projects.map((p) => p.name)
    expect(new Set(nomes).size).toBe(nomes.length)
  })

  it('ferramentas: cada item tem nome e slug de ícone, e a faixa reúne todas', () => {
    const todas = tools.flatMap(([, items]) => items)
    todas.forEach(([nome, slug]) => {
      expect(nome).toBeTruthy()
      expect(slug).toMatch(/^[a-z0-9]+$/)
    })
    expect(marquee).toHaveLength(todas.length)
  })

  it('snapshot tem foco, agora e base', () => {
    expect(snapshot.map(([k]) => k)).toEqual(['foco', 'agora', 'base'])
  })
})
