# Weather App

A React-based weather application displaying current weather conditions and 5-day forecasts for cities.

## Requirements

- Node.js (v20.18.0 or later recommended)
- npm

## Installation

Install project dependencies:

```shell
npm install
```

## Running the Project

Start the development server:

```shell
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`.

## Building for Production

Create a production build:

```shell
npm run build
```

## OpenWeather API Key

This application requires an API key from OpenWeatherMap to fetch real weather data.

1. Create a free account at [OpenWeatherMap](https://openweathermap.org/api)
2. Navigate to your API keys section in the dashboard
3. Copy your API key
4. Create a `.env.local` file in the root directory of the project
5. Add the following content:

```
VITE_OWM_API_KEY=your_api_key_here
VITE_OWM_BASE_URL=https://api.openweathermap.org
```

