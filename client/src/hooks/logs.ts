import { useEffect, useState } from "react";
import { fetchLogs } from "../api/logsApi";
import type { LogsData } from "../types/logsData";
export function useLogs(params: { startDate: string; endDate: string } | null) {
  const [data, setData] = useState<LogsData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params) return;

    setLoading(true);
    setError(null);

    fetchLogs(params)
      .then((items: any) => {
        items.sort((a: any, b: any) => b.count - a.count);
        setData(items);
      })
      .catch((err: any) => {
        setError(err?.response?.data?.message || "Failed to fetch");
      })
      .finally(() => setLoading(false));
  }, [params?.startDate, params?.endDate]);

  return { data, loading, error };
}
