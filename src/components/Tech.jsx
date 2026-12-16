import { useState } from 'react'

// Ícones ficam em public/icons (sem depender de site externo).
export const iconUrl = (slug) => `${import.meta.env.BASE_URL}icons/${slug}.svg`

export default function Tech({ slug, name }) {
  const [ok, setOk] = useState(true)
  return ok ? (
    <img src={iconUrl(slug)} alt="" width="22" height="22" loading="lazy" onError={() => setOk(false)} />
  ) : (
    <span className="fallback">{name[0]}</span>
  )
}
