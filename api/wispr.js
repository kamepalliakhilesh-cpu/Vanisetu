import { handleWisprProxy } from './_proxy.js'

export default async function handler(req, res) {
  await handleWisprProxy(req, res)
}
