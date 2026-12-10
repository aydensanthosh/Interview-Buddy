const DEFAULT_BACKEND_URL = 'https://interview-buddy-hade.onrender.com'

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url)

    if (requestUrl.pathname.startsWith('/api/')) {
      const backendUrl = new URL(env.BACKEND_URL || DEFAULT_BACKEND_URL)
      const targetUrl = new URL(requestUrl.pathname + requestUrl.search, backendUrl)
      const headers = new Headers(request.headers)
      headers.delete('host')

      const requestOptions = {
        method: request.method,
        headers,
        redirect: 'manual',
      }

      if (request.method !== 'GET' && request.method !== 'HEAD') {
        requestOptions.body = request.body
      }

      return fetch(new Request(targetUrl, requestOptions))
    }

    return env.ASSETS.fetch(request)
  },
}
