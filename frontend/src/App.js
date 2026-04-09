import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./App.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

// ✅ YOUR BACKEND URL
const API_URL = "https://backend-v5pi.onrender.com/api/logs";

function App() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 GET logs
  const fetchLogs = async () => {
    try {
      const res = await axios.get(API_URL);
      setLogs(res.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  // 🔥 ADD log
  const addTestLog = async () => {
    try {
      await axios.post(API_URL, {
        message: "Cloud log",
        level: ["info", "warning", "error"][
          Math.floor(Math.random() * 3)
        ],
      });
      fetchLogs();
    } catch (error) {
      console.error("Post error:", error);
    }
  };

  const errorCount = logs.filter(l => l.level === "error").length;
  const warningCount = logs.filter(l => l.level === "warning").length;
  const infoCount = logs.filter(l => l.level === "info").length;

  const chartData = {
    labels: logs.map((_, i) => i + 1),
    datasets: [
      {
        label: "Logs",
        data: logs.map((_, i) => i + 1),
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="container">
      <h1>🚀 Cloud Log Monitor</h1>

      <button onClick={addTestLog} className="add-btn">
        ➕ Generate Log
      </button>

      <div className="cards">
        <div className="card">Total Logs: {logs.length}</div>
        <div className="card error">Errors: {errorCount}</div>
        <div className="card warning">Warnings: {warningCount}</div>
        <div className="card info">Info: {infoCount}</div>
      </div>

      <div className="chart">
        <Line data={chartData} />
      </div>

      <table>
        <thead>
          <tr>
            <th>Message</th>
            <th>Level</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={i} className={`${log.level} ${log.anomaly ? "anomaly" : ""}`}>
              <td>{log.message}</td>
              <td>{log.level}</td>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;