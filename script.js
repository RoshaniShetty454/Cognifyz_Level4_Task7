const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const apiKey = "a65e59810e63c576b147be60ab5ca19d";

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/weather", async (req, res) => {

    const city = req.body.city;

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await axios.get(url);
        const data = response.data;

        res.send(`
        <!DOCTYPE html>
        <html>

        <head>
            <title>Weather Details</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>

            <div class="container">

                <h1>🌦 Weather Details</h1>

                <img class="weather-icon"
                src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

                <div class="result">

                    <h2>📍 City: ${data.name}</h2>

                    <h2>🌡 Temperature: ${data.main.temp} °C</h2>

                    <h2>☁ Weather: ${data.weather[0].description}</h2>

                    <h2>💧 Humidity: ${data.main.humidity}%</h2>

                    <h2>💨 Wind Speed: ${data.wind.speed} km/h</h2>

                    <a href="/">
                        <button>🔍 Search Another City</button>
                    </a>

                </div>

            </div>

        </body>

        </html>
        `);

    } catch (error) {

        res.send(`
        <div class="container">

            <h1>❌ City Not Found</h1>

            <a href="/">
                <button>Go Back</button>
            </a>

        </div>
        `);
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});