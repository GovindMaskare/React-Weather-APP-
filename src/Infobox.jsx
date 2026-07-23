import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./Infobox.css";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudIcon from "@mui/icons-material/Cloud";

export default function InfoBox({ info }) {
  const HOT_URL =
    "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=800";

  const COLD_URL =
    "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800";

  const RAIN_URL =
    "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800";

  const DEFAULT_URL =
    "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=800";

  let image = DEFAULT_URL;

  if (info.humidity > 80) {
    image = RAIN_URL;
  } else if (info.temp >= 30) {
    image = HOT_URL;
  } else if (info.temp <= 15) {
    image = COLD_URL;
  }


  let weatherIcon = <CloudIcon fontSize="large" />;

if (info.humidity > 80) {
  weatherIcon = <ThunderstormIcon fontSize="large" color="primary" />;
} else if (info.temp >= 30) {
  weatherIcon = <WbSunnyIcon fontSize="large" color="warning" />;
} else if (info.temp <= 15) {
  weatherIcon = <AcUnitIcon fontSize="large" color="info" />;
}

  return (
    <div className="InfoBox">
      <h2 className="heading">🌦 Weather Report</h2>

      <Card
        sx={{
          maxWidth: 450,
          borderRadius: 4,
          boxShadow: 6,
        }}
      >
        <CardMedia
          component="img"
          height="280"
          image={image}
          alt="Weather"
        />

        <CardContent>
          <Typography variant="h4" align="center" gutterBottom>
           {weatherIcon} 📍 {info.city}
          </Typography>

          <Typography variant="h6" align="center" color="primary">
            🌡 {info.temp}°C
          </Typography>

          <hr />

          <Typography variant="body1">
            🤗 <b>Feels Like:</b> {info.feelsLike}°C
          </Typography>

          <Typography variant="body1">
            🥶 <b>Min Temp:</b> {info.tempMin}°C
          </Typography>

          <Typography variant="body1">
            🥵 <b>Max Temp:</b> {info.tempMax}°C
          </Typography>

          <Typography variant="body1">
            💧 <b>Humidity:</b> {info.humidity}%
          </Typography>

          <Typography variant="body1">
            ☁️ <b>Condition:</b> {info.weather}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}