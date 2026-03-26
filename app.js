/**
 * Weather App — JavaScript
 * Uses OpenWeatherMap API for current weather + 5-day forecast.
 *
 * SETUP: Replace YOUR_API_KEY below with a free key from:
 * https://openweathermap.org/api
 */

const API_KEY = 'YOUR_API_KEY';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ── DOM references ──────────────────────────────────────────────
const cityInput       = document.getElementById('city-input');
const searchBtn       = document.getElementById('search-btn');
const errorMsg        = document.getElementById('error-msg');
const loadingEl       = document.getElementById('loading');
const weatherCard     = document.getElementById('weather-card');
const forecastSection = document.getElementById('forecast-section');
const forecastGrid    = document.getElementById('forecast-grid');

// ── Event listeners ─────────────────────────────────────────────
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

// Load default city on startup
fetchWeather('London');

// ── Main handler ────────────────────────────────────────────────
function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return showError('Please enter a city name.');
  fetchWeather(city);
}

async function fetchWeather(city) {
  setLoading(true);
  hideError();

  try {
    const [weatherData, forecastData] = await Promise.all([
      fetchJSON(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
      fetchJSON(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`)
    ]);

    renderCurrent(weatherData);
    renderForecast(forecastData);
  } catch (err) {
    showError(err.message || 'Could not fetch weather data. Check your API key or city name.');
    weatherCard.classList.add('hidden');
    forecastSection.classList.add('hidden');
  } finally {
    setLoading(false);
  }
}

// ── Fetch wrapper ────────────────────────────────────────────────
async function fetchJSON(url) {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `HTTP error ${res.status}`);
  return data;
}

// ── Render current weather ───────────────────────────────────────
function renderCurrent(data) {
  document.getElementById('city-name').textContent   = data.name;
  document.getElementById('country').textContent     = data.sys.country;
  document.getElementById('description').textContent = data.weather[0].description;
  document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('feels-like').textContent  = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById('humidity').textContent    = `${data.main.humidity}%`;
  document.getElementById('wind').textContent        = `${Math.round(data.wind.speed * 3.6)} km/h`;
  document.getElementById('visibility').textContent  = `${(data.visibility / 1000).toFixed(1)} km`;
  document.getElementById('pressure').textContent    = `${data.main.pressure} hPa`;

  const icon = document.getElementById('weather-icon');
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  icon.alt = data.weather[0].description;

  weatherCard.classList.remove('hidden');
}

// ── Render 5-day forecast ────────────────────────────────────────
function renderForecast(data) {
  // OpenWeatherMap returns 3-hour intervals — pick one per day (noon)
  const days = {};

  data.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    const hour   = date.getHours();

    if (!days[dayKey]) {
      days[dayKey] = { temps: [], icons: [], date };
    }
    days[dayKey].temps.push(item.main.temp);
    if (hour >= 12 && hour <= 15) days[dayKey].icon = item.weather[0].icon;
    else if (!days[dayKey].icon)  days[dayKey].icon = item.weather[0].icon;
  });

  const dayEntries = Object.values(days).slice(0, 5);

  forecastGrid.innerHTML = dayEntries.map(day => {
    const hi = Math.round(Math.max(...day.temps));
    const lo = Math.round(Math.min(...day.temps));
    const dayName = day.date.toLocaleDateString('en', { weekday: 'short' });
    const icon = day.icon || '01d';

    return `
      <div class="forecast-card">
        <p class="day">${dayName}</p>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon" />
        <p class="hi">${hi}°</p>
        <p class="lo">${lo}°</p>
      </div>
    `;
  }).join('');

  forecastSection.classList.remove('hidden');
}

// ── UI helpers ───────────────────────────────────────────────────
function setLoading(show) {
  loadingEl.classList.toggle('hidden', !show);
}

function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.classList.remove('hidden');
}

function hideError() {
  errorMsg.classList.add('hidden');
}
