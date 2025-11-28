import fs from 'fs'
import path from 'path'
import readline from 'readline'
import { LOG_DIR } from '../config/path.js'
import { extractMMDDFromLogLine, isMmddInRange } from '../utils/mmdd.js'

function parseComputerName(line) {
  if (!line) return null
  let m = line.match(/ComputerName\s*:\s*([A-Za-z0-9_.-]+)/i)
  if (m && m[1]) return m[1]

  m = line.match(/\)\s*([A-Za-z0-9_.-]+)/)
  if (m && m[1] && !/disconnect/i.test(m[1])) return m[1]

  m = line.match(/\]\s*([A-Za-z0-9_.-]+)/)
  if (m && m[1] && !/disconnect/i.test(m[1])) return m[1]

  m = line.match(/(?:PC|Host|Hostname|Workstation)\s*[:=]?\s*([A-Za-z0-9_.-]+)/i)
  if (m && m[1]) return m[1]

  return null
}

export async function aggregateDisconnectsBetweenMMDDs({ startNum, endNum }) {
  const files = fs.readdirSync(LOG_DIR).filter(f => f.endsWith('.log'))
  const counts = new Map()

  for (const fname of files) {
    const full = path.join(LOG_DIR, fname)
    if (!fs.existsSync(full)) continue

    const stream = fs.createReadStream(full, { encoding: 'utf8' })
    const rl = readline.createInterface({ input: stream, crlfDelay: Infinity })

    for await (const line of rl) {
      const mmddNum = extractMMDDFromLogLine(line)
      if (mmddNum === null || mmddNum === undefined) continue

      if (!isMmddInRange(mmddNum, startNum, endNum)) continue
      const comp = parseComputerName(line)
      if (!comp) continue

      counts.set(comp, (counts.get(comp) || 0) + 1)
    }

    rl.close()
  }

  const arr = Array.from(counts.entries()).map(([computerName, count]) => ({ computerName, count }))
  arr.sort((a, b) => b.count - a.count)
  return arr
}
