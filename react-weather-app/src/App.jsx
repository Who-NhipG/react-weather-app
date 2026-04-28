import { useState, useEffect } from 'react'
import "./App.css";

function App() {
  const [city,setCity] = useState(() => {
    return localStorage.getItem("lastCity") || "";
  });
  const [weather,setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const apiKey = "e62c6abcdbf34cba38b0d925b5bb0193";
  const fetchWeather = async () => {
  if (city.trim() === "") {
    setError("Please enter a city.");
    setWeather(null);
    return;
  }

  setLoading(true);
  setError("");
  setWeather(null);

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      setError("City not found.");
      setWeather(null);
    } else {
      setWeather(data);
      localStorage.setItem("lastCity", city);
    }
  } catch {
    setError("Failed to fetch weather data.");
    setWeather(null);
  }

  setLoading(false);
};

  const handleEnter = (event) => {
    if (event.key === "Enter") {
      fetchWeather();
    }
  };

  return (
  <div className='container'>
    <h1>React Weather App</h1>
    <input type="text" placeholder='Enter city name' value={city} onChange={(event) => setCity(event.target.value)}
    onKeyDown={handleEnter}/>
    <button onClick={fetchWeather}>Search</button>
    {loading && <p className='loading'>loading...</p>}
    {error && <p className='error'>{error}</p>}
    {weather && (
      <div className='weather-card'>
        <h2>{weather.name}</h2>
        <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
        />
        <p>Temperature: {weather.main.temp}°C</p>
        <p>Weather: {weather.weather[0].description}</p>
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind Speed: {weather.wind.speed} m/s</p>
      </div>
    )}
  </div>
  );
}

export default App
