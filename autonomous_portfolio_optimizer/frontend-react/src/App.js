import React, { useState } from "react";
import axios from "axios";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

function App() {
  const [output, setOutput] = useState("");
  const [chartData, setChartData] = useState([]);

  const train = async () => {
    const res = await axios.get("http://127.0.0.1:8000/train");
    setOutput(JSON.stringify(res.data));
  };

  const predict = async () => {
    const res = await axios.get("http://127.0.0.1:8000/predict");
    setOutput(JSON.stringify(res.data));
  };

  const getStockData = async () => {
    const res = await axios.get("http://127.0.0.1:8000/stock-data");
    setChartData(res.data.data.map(d => ({
      date: d.Date,
      close: d.Close
    })));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Autonomous Portfolio Optimizer</h1>
      <button onClick={train}>Train Model</button>
      <button onClick={predict}>Get Action</button>
      <button onClick={getStockData}>Load Stock Data</button>
      <pre>{output}</pre>
      {chartData.length > 0 && (
        <LineChart width={800} height={400} data={chartData}>
          <Line type="monotone" dataKey="close" stroke="#8884d8" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
        </LineChart>
      )}
    </div>
  );
}

export default App;
