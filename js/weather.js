const weatherBtn = document.getElementById("search-weather");

const cityInput = document.getElementById("city");

const weatherResult = document.getElementById("weather-result");

weatherBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    weatherResult.innerHTML = `
      <p>Please enter a city name.</p>
    `;

    return;
  }

  weatherResult.innerHTML = `
    <div class="weather-loading">
      Loading...
    </div>
  `;

  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);

    const data = await response.json();

    const current = data.current_condition[0];

    const temp = current.temp_C;

    const humidity = current.humidity;

    const wind = current.windspeedKmph;

    const condition = current.weatherDesc[0].value;

    weatherResult.innerHTML = `

      <div class="weather-box">

        <div class="weather-temp">
          ${temp}°C
        </div>

        <h3>${city}</h3>

        <p class="condition">
          ${condition}
        </p>

        <div class="weather-info">

          <div class="weather-item">
            💧 ${humidity}%
          </div>

          <div class="weather-item">
            🌬️ ${wind} km/h
          </div>

        </div>

      </div>

    `;
  } catch (error) {
    weatherResult.innerHTML = `
      <p class="weather-error">
        City not found ❌
      </p>
    `;

    console.log(error);
  }
}

window.addEventListener("load", () => {
  cityInput.value = "Delhi";

  getWeather();
});
