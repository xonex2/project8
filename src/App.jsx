import React, { useState} from 'react'
import './App.css'
const API_KEY = 'accea6a5aad356dc9e4a0f5c1d02a346'

export default function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState("")

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name")
      return
    }
    try {
      setError("");
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)

      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };
  return (
    <div className='app'>
      <div className='header'>
        <h1>Weather App</h1>
      </div>
      <div className='section'>
        <div className='search'>
          <input type='text' placeholder='Enter a city' value={city} onChange={(e) => setCity(e.target.value)} required />
          <button type='submit' placeholder='Search' onClick={getWeather}>Search</button>
         </div>
         {error && <p className='error'>{error}</p>}
          {weather && (
            <div className='weather-info'>
              <h2>{weather.name}, {weather.sys.country}</h2>
              <p>Temperature: {weather.main.temp} °C</p>
              <p>Weather: {weather.weather[0].description}</p>
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind Speed: {weather.wind.speed} m/s</p>
            </div>
          )}
        </div>
      <div className='footer'></div>
    </div>

  )
}