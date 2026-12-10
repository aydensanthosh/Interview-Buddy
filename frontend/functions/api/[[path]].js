import { proxyApiRequest } from '../../worker.js'

export function onRequest(context) {
  return proxyApiRequest(context.request, context.env)
}
