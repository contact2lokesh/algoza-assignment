import { useState } from "react";
import "../styles/form.css"

type Props = {
  onSubmit: (startDate: string, endDate: string) => void
}

const DateForm = ({ onSubmit }: Props) => {
    const today = new Date().toISOString().slice(0, 10)
  const [startDate, setStartDate] = useState(today)
  const [endDate, setEndDate] = useState(today)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!startDate || !endDate) {
      setError("Both dates are required")
      return
    }
    if (startDate > endDate) {
      setError("Start date cannot be after end date")
      return
    }

    onSubmit(startDate, endDate)
  }
  return (
    <form onSubmit={handleSubmit} className="date-form">
      <div className="form-group">
        <label>Start Date</label>
        <input type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)} />
      </div>

      <div className="form-group">
        <label>End Date</label>
        <input type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)} />
      </div>

      <button className="button-primary" type="submit">Fetch</button>

      {error && <span className="form-error">{error}</span>}
    </form>
  )
}

export default DateForm