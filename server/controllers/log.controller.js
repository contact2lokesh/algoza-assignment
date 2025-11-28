import { mmddFromISO } from '../utils/mmdd.js'
import { aggregateDisconnectsBetweenMMDDs } from '../services/log.service.js'

export async function disconnectsByMMDD(req, res, next) {
  try {
    const { startDate, endDate } = req.query
    if (!startDate || !endDate) {
      return res.status(400).json({ message: 'startDate and endDate are required (YYYY-MM-DD)' })
    }

    const startNum = mmddFromISO(startDate)
    const endNum = mmddFromISO(endDate)
    if (startNum === null || endNum === null) {
      return res.status(400).json({ message: 'Invalid startDate or endDate' })
    }

    const rows = await aggregateDisconnectsBetweenMMDDs({ startNum, endNum })
    return res.json(rows)
  } catch (err) {
    next(err)
  }
}
