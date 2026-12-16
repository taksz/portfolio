import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom não tem IntersectionObserver: simulamos como "tudo visível".
class IO {
  constructor(cb) { this.cb = cb }
  observe(el) { this.cb([{ isIntersecting: true, target: el }]) }
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver = IO

afterEach(() => { cleanup(); vi.restoreAllMocks() })
