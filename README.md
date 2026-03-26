# Weather App — JavaScript

A clean browser-based weather app using the **OpenWeatherMap API**. Shows current conditions and a 5-day forecast.

## What It Demonstrates
- Fetch API with `async/await`
- `Promise.all` for parallel API calls
- DOM manipulation
- Error handling and loading states
- Responsive CSS (Grid, Flexbox, backdrop-filter)

## Setup

1. Get a free API key at https://openweathermap.org/api
2. Open `app.js` and replace `YOUR_API_KEY` with your key
3. Open `index.html` in any browser — no build step needed

## Features
- Current temperature, feels-like, humidity, wind, pressure, visibility
- 5-day forecast with daily high/low
- City search with keyboard support (Enter key)
- Error messages for invalid cities / API issues
- Responsive layout for mobile

## Project Structure
```
weather-app-js/
├── index.html    # Markup
├── style.css     # Glassmorphism dark UI
└── app.js        # All API calls + DOM rendering
```
