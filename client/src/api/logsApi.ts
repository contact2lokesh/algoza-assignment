import api from "./api";
import type { LogsData } from "../types/logsData";
export async function fetchLogs(params: { startDate: string; endDate: string }) {
  console.log(params.startDate);
  console.log(params.endDate);
  const res = await api.get<LogsData[]>("/api/logs/", { params });
  return res.data;
}
