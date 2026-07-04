import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import './Reports.css';

interface ReportRow {
  destination: string;
  likesCount: number;
}

export default function Reports() {
  const { token } = useAuth();
  const [data, setData] = useState<ReportRow[]>([]);
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:3001/api/reports/likes', { headers })
      .then(res => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  function downloadCsv() {
    window.open('http://localhost:3001/api/reports/likes/csv?token=' + token, '_blank');
  }

  async function handleCsvDownload() {
    const res = await axios.get('http://localhost:3001/api/reports/likes/csv', {
      headers,
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'likes-report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="reports-header">
        <h1>Likes Report</h1>
        <button className="btn-primary" onClick={handleCsvDownload}>
          Download CSV
        </button>
      </div>

      {loading ? (
        <p className="loading-msg">Loading...</p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="destination"
                angle={-35}
                textAnchor="end"
                interval={0}
                tick={{ fontSize: 12 }}
              />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="likesCount" name="Likes" fill="#1a73e8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
