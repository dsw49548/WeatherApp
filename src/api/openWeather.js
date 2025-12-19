import axios from 'axios';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = import.meta.env.VITE_OWM_BASE_URL || 'https://api.openweathermap.org';

if (!API_KEY) {
    console.error('VITE_OWM_API_KEY is not set in environment variables');
}

const api = axios.create({
    baseURL: BASE_URL,
});

const getErrorMessage = (error) => {
    if (error.response) {
        const status = error.response.status;
        const data = error.response.data;
        if (status === 401) {
            return 'Invalid API key';
        }
        if (status === 404) {
            return 'Not found';
        }
        if (data?.message) {
            return data.message;
        }
        return `API error: ${status}`;
    }
    if (error.request) {
        return 'No response from server';
    }
    return error.message || 'Unknown error';
};

export const geocodeCity = async (query) => {
    try {
        const response = await api.get('/geo/1.0/direct', {
            params: {
                q: query,
                limit: 5,
                appid: API_KEY,
            },
        });
        return response.data.map((item) => ({
            id: `${item.name.toLowerCase().replace(/\s+/g, '-')}-${item.country.toLowerCase()}`,
            name: item.name,
            country: item.country,
            lat: item.lat,
            lon: item.lon,
        }));
    } catch (error) {
        throw new Error('Geocoding failed: ' + getErrorMessage(error));
    }
};

export const getCurrent = async (lat, lon) => {
    if (!API_KEY) {
        throw new Error('API key is not configured. Please set VITE_OWM_API_KEY in .env.local');
    }
    try {
        const response = await api.get('/data/2.5/weather', {
            params: {
                lat,
                lon,
                units: 'metric',
                appid: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        const message = getErrorMessage(error);
        if (message.includes('Invalid API key') || message.includes('401')) {
            throw new Error('Invalid API key. Please check your VITE_OWM_API_KEY in .env.local');
        }
        throw new Error('Current weather fetch failed: ' + message);
    }
};

export const getForecast5 = async (lat, lon) => {
    try {
        const response = await api.get('/data/2.5/forecast', {
            params: {
                lat,
                lon,
                units: 'metric',
                appid: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Forecast fetch failed: ' + getErrorMessage(error));
    }
};
