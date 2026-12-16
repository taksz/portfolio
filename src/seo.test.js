import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(__dirname, '..')
const html = readFileSync(resolve(root, 'index.html'), 'utf8')
const SITE = 'https://taksz.github.io/portfolio/'

describe('A — SEO e compartilhamento', () => {
  it('index.html tem canonical apontando para o site', () => {
    expect(html).toContain(`<link rel="canonical" href="${SITE}"`)
  })

  it('index.html tem imagem de pré-visualização (og:image e twitter:card)', () => {
    expect(html).toMatch(/<meta property="og:image" content="https:\/\/taksz\.github\.io\/portfolio\/og\.png"/)
    expect(html).toContain('<meta property="og:url"')
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image"')
  })

  it('a imagem de pré-visualização existe em public/', () => {
    expect(existsSync(resolve(root, 'public/og.png'))).toBe(true)
  })

  // robots.txt fica de fora: num site de projeto (/portfolio/) o Google só lê o da raiz taksz.github.io.
  it('tem página 404 que leva de volta ao portfólio', () => {
    const p404 = resolve(root, 'public/404.html')
    expect(existsSync(p404)).toBe(true)
    expect(readFileSync(p404, 'utf8')).toContain('/portfolio/')
  })
})
