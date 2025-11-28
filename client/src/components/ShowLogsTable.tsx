import type { LogsData } from '../types/logsData'
import "../styles/table.css"
 
type Props = {
  rows: LogsData[]
}

const ShowLogsTable = ({ rows }: Props) => {
    if (!rows.length) {
    return <div className="no-data">No data found</div>
  }
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Computer Name</th>
            <th>Disconnect Count</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.computerName}>
              <td>{r.computerName}</td>
              <td>{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ShowLogsTable