const weatherData = {
  "mumbai": {
    city: "Mumbai", country: "India", tempC: 31, condition: "Partly Cloudy",
    icon: "⛅", humidity: "78%", wind: "22 km/h", visibility: "6 km", feelsLike: 35,
    forecast: [
      { day: "Tue", icon: "🌧️", temp: 29 },
      { day: "Wed", icon: "⛈️", temp: 27 },
      { day: "Thu", icon: "🌦️", temp: 30 },
      { day: "Fri", icon: "⛅", temp: 32 },
      { day: "Sat", icon: "☀️", temp: 33 }
    ]
  },
  "delhi": {
    city: "Delhi", country: "India", tempC: 38, condition: "Sunny & Hot",
    icon: "☀️", humidity: "45%", wind: "12 km/h", visibility: "5 km", feelsLike: 42,
    forecast: [
      { day: "Tue", icon: "☀️", temp: 39 },
      { day: "Wed", icon: "🌤️", temp: 37 },
      { day: "Thu", icon: "⛅", temp: 35 },
      { day: "Fri", icon: "🌧️", temp: 31 },
      { day: "Sat", icon: "🌦️", temp: 33 }
    ]
  },
  "rourkela": {
    city: "Rourkela", country: "India", tempC: 34, condition: "Hot & Humid",
    icon: "🌤️", humidity: "65%", wind: "14 km/h", visibility: "9 km", feelsLike: 38,
    forecast: [
      { day: "Tue", icon: "🌤️", temp: 35 },
      { day: "Wed", icon: "⛅", temp: 33 },
      { day: "Thu", icon: "🌧️", temp: 29 },
      { day: "Fri", icon: "🌦️", temp: 30 },
      { day: "Sat", icon: "☀️", temp: 34 }
    ]
  },
  "london": {
    city: "London", country: "United Kingdom", tempC: 14, condition: "Overcast",
    icon: "🌥️", humidity: "82%", wind: "28 km/h", visibility: "10 km", feelsLike: 11,
    forecast: [
      { day: "Tue", icon: "🌧️", temp: 12 },
      { day: "Wed", icon: "🌦️", temp: 13 },
      { day: "Thu", icon: "⛅", temp: 15 },
      { day: "Fri", icon: "🌤️", temp: 16 },
      { day: "Sat", icon: "🌥️", temp: 14 }
    ]
  },
  "tokyo": {
    city: "Tokyo", country: "Japan", tempC: 22, condition: "Clear Sky",
    icon: "🌸", humidity: "60%", wind: "16 km/h", visibility: "12 km", feelsLike: 23,
    forecast: [
      { day: "Tue", icon: "☀️", temp: 23 },
      { day: "Wed", icon: "🌤️", temp: 21 },
      { day: "Thu", icon: "⛅", temp: 20 },
      { day: "Fri", icon: "🌧️", temp: 18 },
      { day: "Sat", icon: "🌦️", temp: 19 }
    ]
  },
  "new york": {
    city: "New York", country: "United States", tempC: 18, condition: "Mostly Sunny",
    icon: "🌤️", humidity: "55%", wind: "20 km/h", visibility: "14 km", feelsLike: 17,
    forecast: [
      { day: "Tue", icon: "☀️", temp: 20 },
      { day: "Wed", icon: "🌤️", temp: 19 },
      { day: "Thu", icon: "⛅", temp: 17 },
      { day: "Fri", icon: "🌧️", temp: 14 },
      { day: "Sat", icon: "🌦️", temp: 16 }
    ]
  }
};

let currentTempC = 0;
let isCelsius = true;

function searchWeather() {
  const input = document.getElementById('cityInput').value.trim().toLowerCase();
  displayWeather(input);
}

function quickSearch(city) {
  document.getElementById('cityInput').value = city;
  displayWeather(city.toLowerCase());
}

function displayWeather(key) {
  const data = weatherData[key];
  const errorMsg = document.getElementById('errorMsg');
  const weatherCard = document.getElementById('weatherCard');

  if (!data) {
    errorMsg.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    return;
  }

  errorMsg.classList.add('hidden');
  weatherCard.classList.remove('hidden');

  currentTempC = data.tempC;
  isCelsius = true;

  document.getElementById('cityName').textContent = data.city;
  document.getElementById('countryName').textContent = data.country;
  document.getElementById('dateText').textContent = new Date().toDateString();
  document.getElementById('weatherIcon').textContent = data.icon;
  document.getElementById('tempC').textContent = data.tempC;
  document.getElementById('condition').textContent = data.condition;
  document.getElementById('humidity').textContent = data.humidity;
  document.getElementById('wind').textContent = data.wind;
  document.getElementById('visibility').textContent = data.visibility;
  document.getElementById('feelsLike').textContent = `${data.feelsLike}°C`;
  document.querySelector('.toggle-unit').textContent = 'Switch to °F';
  document.querySelector('.unit').textContent = '°C';

  const forecastGrid = document.getElementById('forecastGrid');
  forecastGrid.innerHTML = '';
  data.forecast.forEach(f => {
    forecastGrid.innerHTML += `
      <div class="forecast-day">
        <span class="f-day">${f.day}</span>
        <span class="f-icon">${f.icon}</span>
        <span class="f-temp">${f.temp}°</span>
      </div>`;
  });
}

function toggleUnit() {
  const tempEl = document.getElementById('tempC');
  const unitEl = document.querySelector('.unit');
  const btn = document.querySelector('.toggle-unit');
  const feelsLike = document.getElementById('feelsLike');

  if (isCelsius) {
    const f = Math.round((currentTempC * 9/5) + 32);
    tempEl.textContent = f;
    unitEl.textContent = '°F';
    btn.textContent = 'Switch to °C';
    feelsLike.textContent = `${Math.round((parseInt(feelsLike.textContent) * 9/5) + 32)}°F`;
  } else {
    tempEl.textContent = currentTempC;
    unitEl.textContent = '°C';
    btn.textContent = 'Switch to °F';
    feelsLike.textContent = `${Math.round((parseInt(feelsLike.textContent) - 32) * 5/9)}°C`;
  }
  isCelsius = !isCelsius;
}