import { useState } from "react";
import { getWeatherByDate, getWeatherByMonth } from "../services/weatherApi";

function WeatherByDate() {
  const [date, setDate] = useState("");
  const [month, setMonth] = useState("");
  const [data, setData] = useState(null);

  return (
    <div className="card">
      <h3>Weather Details</h3>

      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <button onClick={() => setData(getWeatherByDate(date))}>
        By Date
      </button>

      <br /><br />

      <input
        type="number"
        placeholder="Month (1-12)"
        onChange={(e) => setMonth(e.target.value)}
      />
      <button onClick={() => setData(getWeatherByMonth(month))}>
        By Month
      </button>

      {data && (
        <div>
          <p>Condition: {data.condition}</p>
          <p>Temperature: {data.temperature}</p>
          <p>Humidity: {data.humidity}</p>
          <p>Pressure: {data.pressure}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherByDate;
