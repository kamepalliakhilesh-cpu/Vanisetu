import { handleTranslateProxy } from './_proxy.js'

export default async function handler(req, res) {
  await handleTranslateProxy(req, res)
}
