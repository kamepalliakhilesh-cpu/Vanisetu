import { handleWhisperProxy } from './_proxy.js'

export default async function handler(req, res) {
  await handleWhisperProxy(req, res)
}
