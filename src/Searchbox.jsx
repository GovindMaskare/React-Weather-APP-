import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import "./Searchbox.css";

export default function Searchbox({ updateInfo }) {
  const [city, setCity] = useState("");

  const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
  const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f731ab9ca26617aa4a60261558926d5d";

  const getWeatherInfo = async () => {
    // 1.isse  Latitude & Longitude milege
    const geoResponse = await fetch(
      `${GEO_URL}?q=${city}&limit=1&appid=${API_KEY}`
    );

    const geoData = await geoResponse.json();

    if (geoData.length === 0) {
      alert("City not found!");
      return;
    }
    if (
  !geoData[0].name.toLowerCase().includes(city.trim().toLowerCase())
) {
  alert("Please enter a valid city name.");
  return;
}
 
    const lat = geoData[0].lat;
    const lon = geoData[0].lon;

  

    // 2.  Latitude & Longitude  isse puri Information nikalege
    const weatherResponse = await fetch(
      `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const weatherData = await weatherResponse.json();

    console.log(weatherData);
  let result = {
    city: city,
  temp: weatherData.main.temp,
  tempMin: weatherData.main.temp_min,
  tempMax: weatherData.main.temp_max,
  humidity: weatherData.main.humidity,
  feelsLike: weatherData.main.feels_like,
  weather: weatherData.weather[0].description,
};
updateInfo(result);

 
};
  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await getWeatherInfo();

    setCity("");
  };


  return (
    <div className="Searchbox">
      <h2>Search City Weather</h2>

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}