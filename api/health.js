import { handleHealth } from './_proxy.js'

export default function handler(req, res) {
  handleHealth(req, res)
}
