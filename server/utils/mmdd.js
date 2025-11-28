export function mmddFromISO(dateStr) {
  const d = new Date(dateStr)
  if (isNaN(d)) return null
  const mm = d.getUTCMonth() + 1
  const dd = d.getUTCDate()
  return mm * 100 + dd
}

export function extractMMDDFromLogLine(line) {
  if (typeof line !== 'string') return null
  const m = line.match(/\((\d{1,2}[\/-]\d{1,2})\s+\d{2}:\d{2}:\d{2}/)
  if (!m) return null
  const [mm, dd] = m[1].replace('-', '/').split('/').map(Number)
  if (!Number.isInteger(mm) || !Number.isInteger(dd)) return null
  return mm * 100 + dd
}

export function isMmddInRange(mmddNum, startNum, endNum) {
  if (startNum <= endNum) return mmddNum >= startNum && mmddNum <= endNum
  return mmddNum >= startNum || mmddNum <= endNum
}
