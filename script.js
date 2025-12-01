const API_KEY = "d18fe5d64dd54a0d98e124339250112";

const btn = document.getElementById("getWeatherBtn");

btn.addEventListener("click", getWeather);

async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");
    const error = document.getElementById("error");
    const loader = document.getElementById("loader");

    result.innerHTML = "";
    error.innerHTML = "";
    loader.style.display = "block";

    if (!city) {
        loader.style.display = "none";
        error.innerHTML = "❌ Please enter a city.";
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            loader.style.display = "none";
            error.innerHTML = "❌ City not found or API issue.";
            return;
        }

        const data = await response.json();
        loader.style.display = "none";

        result.innerHTML = `
            <div class="weather-card">
                <h3>${data.location.name}, ${data.location.country}</h3>
                <img src="https:${data.current.condition.icon}">
                <h3>${data.current.condition.text}</h3>
                <p>🌡 Temperature: <b>${data.current.temp_c}°C</b></p>
                <p>💧 Humidity: <b>${data.current.humidity}%</b></p>
                <p>💨 Wind Speed: <b>${data.current.wind_kph} kph</b></p>
                <p>☁ Cloud: <b>${data.current.cloud}%</b></p>
            </div>
        `;
    } catch (e) {
        loader.style.display = "none";
        error.innerHTML = "⚠ CORS blocked — open with VS Code Live Server.";
    }
}
