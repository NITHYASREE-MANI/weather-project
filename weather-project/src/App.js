import WeatherByDate from "./components/WeatherByDate";
import TemperatureStats from "./components/TemperatureStats";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h2>Delhi Weather App</h2>
      <WeatherByDate />
      <TemperatureStats />
    </div>
  );
}

export default App;