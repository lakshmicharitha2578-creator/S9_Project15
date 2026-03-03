import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  const getWeather = async () => {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found");
      return;
    }

    const { latitude, longitude } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    setWeather(weatherData.current_weather);
  };

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="user-page">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h2 className="user-title">User Dashboard - Weather</h2>
          <button className="btn logout-btn text-white" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="mt-4 d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn search-btn text-dark" onClick={getWeather}>
            Search
          </button>
        </div>

        {weather && (
          <div className="card weather-card mt-4 p-4 shadow">
            <h4>🌡 Temperature: {weather.temperature}°C</h4>
            <p>💨 Wind Speed: {weather.windspeed} km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;