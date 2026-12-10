const DEFAULT_BACKEND_URL = 'https://interview-buddy-hade.onrender.com'

const STRIPPED_REQUEST_HEADERS = new Set([
  'host',
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'cdn-loop',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-port',
  'x-real-ip',
  'origin',
  'referer',
])

function buildUpstreamHeaders(requestHeaders, requestUrl) {
  const headers = new Headers()

  for (const [name, value] of requestHeaders.entries()) {
    const lowerName = name.toLowerCase()
    if (lowerName.startsWith('cf-') || STRIPPED_REQUEST_HEADERS.has(lowerName)) {
      continue
    }
    headers.set(name, value)
  }

  headers.set('x-forwarded-proto', requestUrl.protocol.replace(':', '') || 'https')
  return headers
}

/**
 * Proxies /api/* requests to the Render backend without leaking Cloudflare edge headers.
 */
export async function proxyApiRequest(request, env = {}) {
  const requestUrl = new URL(request.url)
  const backendUrl = new URL(env.BACKEND_URL || env.VITE_API_URL || DEFAULT_BACKEND_URL)
  const targetUrl = new URL(requestUrl.pathname + requestUrl.search, backendUrl)
  const headers = buildUpstreamHeaders(request.headers, requestUrl)

  const requestOptions = {
    method: request.method,
    headers,
    redirect: 'manual',
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    requestOptions.body = request.body
    requestOptions.duplex = 'half'
  }

  try {
    return await fetch(new Request(targetUrl, requestOptions))
  } catch (error) {
    console.error('Backend proxy request failed:', error)
    return new Response(
      JSON.stringify({ message: 'Unable to reach the backend service. Please try again.' }),
      {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      },
    )
  }
}

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url)

    if (requestUrl.pathname.startsWith('/api/')) {
      return proxyApiRequest(request, env)
    }

    return env.ASSETS.fetch(request)
  },
}
