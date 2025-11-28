import { useState } from 'react'
import DateForm from '../components/DateForm'
import ShowLogsTable from '../components/ShowLogsTable'
import { useLogs } from '../hooks/logs'
import "../styles/layout.css"

export default function ShowLogsPage() {
  const [params, setParams] = useState<{ startDate: string; endDate: string } | null>(null)
  const { data, loading, error } = useLogs(params)

  return (
    <div className="container">
      <h2 className="page-title">Disconnects Report</h2>

      <DateForm onSubmit={(s, e) => setParams({ startDate: s, endDate: e })} />

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && <ShowLogsTable rows={data} />}
    </div>
  )
}
