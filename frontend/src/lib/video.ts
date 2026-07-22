export type VideoSource =
  | { kind: 'file'; src: string }
  | { kind: 'youtube'; src: string }

const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com']
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/

/** Converte "90", "1m30s" ou "2h3m4s" em segundos; devolve 0 se não reconhecer. */
function parseStartSeconds(value: string | null): number {
  if (!value) return 0
  if (/^\d+$/.test(value)) return Number(value)

  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)
  if (!match) return 0
  const [, h, m, s] = match
  return Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0)
}

function youtubeIdFrom(url: URL): string | null {
  const host = url.hostname.toLowerCase()

  if (host === 'youtu.be') {
    const id = url.pathname.slice(1).split('/')[0]
    return YOUTUBE_ID.test(id) ? id : null
  }

  if (!YOUTUBE_HOSTS.includes(host)) return null

  const fromQuery = url.searchParams.get('v')
  if (fromQuery && YOUTUBE_ID.test(fromQuery)) return fromQuery

  // /embed/ID, /shorts/ID, /live/ID e /v/ID
  const segments = url.pathname.split('/').filter(Boolean)
  if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
    return YOUTUBE_ID.test(segments[1]) ? segments[1] : null
  }

  return null
}

/**
 * Descobre como um vídeo deve ser exibido. Links do YouTube viram um embed em
 * iframe (a tag <video> não os reproduz); qualquer outra URL é tratada como
 * arquivo direto, que é como as aulas já funcionavam.
 */
export function resolveVideoSource(rawUrl: string | null | undefined): VideoSource | null {
  const trimmed = rawUrl?.trim()
  if (!trimmed) return null

  // Aceita colagens sem protocolo, como "youtu.be/abc123".
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    return { kind: 'file', src: trimmed }
  }

  const id = youtubeIdFrom(url)
  if (!id) return { kind: 'file', src: trimmed }

  const start = parseStartSeconds(url.searchParams.get('start') ?? url.searchParams.get('t'))
  // youtube-nocookie evita rastreamento antes de o aluno dar play.
  const embed = new URL(`https://www.youtube-nocookie.com/embed/${id}`)
  embed.searchParams.set('rel', '0')
  if (start > 0) embed.searchParams.set('start', String(start))

  return { kind: 'youtube', src: embed.toString() }
}
