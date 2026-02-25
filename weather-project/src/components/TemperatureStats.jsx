import { useState } from "react";
import { getTemperatureStats } from "../services/weatherApi";

function TemperatureStats() {
  const [year, setYear] = useState("");
  const [list, setList] = useState([]);

  return (
    <div className="card">
      <h3>Temperature Stats</h3>

      <input
        type="number"
        placeholder="Enter Year"
        onChange={(e) => setYear(e.target.value)}
      />
      <button onClick={() => setList(getTemperatureStats(year))}>
        Search
      </button>

      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Max</th>
            <th>Median</th>
            <th>Min</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, i) => (
            <tr key={i}>
              <td>{item.month}</td>
              <td>{item.max}</td>
              <td>{item.median}</td>
              <td>{item.min}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TemperatureStats;
