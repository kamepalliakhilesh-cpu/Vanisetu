import { handleTtsProxy } from './_proxy.js'

export default async function handler(req, res) {
  await handleTtsProxy(req, res)
}
