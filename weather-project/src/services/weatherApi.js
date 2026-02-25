export function getWeatherByDate(date) {
  return {
    condition: "Sunny",
    temperature: 35,
    humidity: 40,
    pressure: 1010
  };
}

export function getWeatherByMonth(month) {
  return {
    condition: "Cloudy",
    temperature: 32,
    humidity: 55,
    pressure: 1008
  };
}

export function getTemperatureStats(year) {
  return [
    { month: "Jan", max: 25, median: 18, min: 10 },
    { month: "Feb", max: 28, median: 21, min: 13 },
    { month: "Mar", max: 33, median: 26, min: 18 }
  ];
}