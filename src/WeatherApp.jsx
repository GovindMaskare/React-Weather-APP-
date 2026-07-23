import { useState } from "react";
import Searchbox from "./Searchbox";
import Infobox from "./Infobox";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);

  const updateInfo = (result) => {
    setWeatherInfo(result);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather App</h2>

      <Searchbox updateInfo={updateInfo} />

      {weatherInfo && <Infobox info={weatherInfo} />}
    </div>
  );
}