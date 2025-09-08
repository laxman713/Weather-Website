import { useState } from "react";
import axios from "axios";

function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "526f1551ed20e9def53041607c953b81"; // replace with your actual key

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );
      setWeather(res.data);
      setError("");
    } catch (err) {
      setWeather(null);
      setError("City not found!");
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h2>Weather Forecast</h2>

      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Enter city name"
          className="form-control"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn btn-primary mt-2" onClick={fetchWeather}>
          Search
        </button>
      </div>

      {/* Error */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Weather Card */}
      {weather && (
        <div className="card mx-auto" style={{ width: "18rem" }}>
          <div className="card-body">
            <h5 className="card-title">{weather.name}</h5>
            <p className="card-text">
              <strong>Temperature:</strong> {weather.main.temp}°C <br />
              <strong>Feels Like:</strong> {weather.main.feels_like}°C <br />
              <strong>Humidity:</strong> {weather.main.humidity}% <br />
              <strong>Pressure:</strong> {weather.main.pressure} hPa <br />
              <strong>Wind:</strong> {weather.wind.speed} m/s <br />
              <strong>Condition:</strong> {weather.weather[0].description} <br />
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherCard;
