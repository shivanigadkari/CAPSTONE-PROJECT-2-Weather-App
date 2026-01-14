const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Home route
app.get('/', (req, res) => {
  res.render('index', { weather: null, icon: null, backgroundClass: "", error: null });
});

// Weather route
app.get('/weather', async (req, res) => {
  const city = req.query.city;
  const apiKey = '34b0aa64585f10b6da7930f9fbcf975c'; // Replace with your key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    const weather = response.data;

    // Local icon path
    const icon = "/icons/" + weather.weather[0].icon + "@2x.png";
    console.log("Icon URL:", icon);

    // Background class logic
    let condition = weather.weather[0].main.toLowerCase();
    let backgroundClass = "";

    if (condition.includes("clear")) backgroundClass = "clear-sky";
    else if (condition.includes("cloud")) backgroundClass = "clouds";
    else if (condition.includes("rain")) backgroundClass = "rain";
    else if (condition.includes("snow")) backgroundClass = "snow";
    else if (condition.includes("mist") || condition.includes("fog")) backgroundClass = "mist";

    res.render('index', {
      weather: `It's ${weather.main.temp}°C in ${weather.name} with ${weather.weather[0].description}`,
      icon: icon,
      backgroundClass: backgroundClass,
      error: null
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.render('index', { weather: null, icon: null, backgroundClass: "", error: 'City not found, try again!' });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));