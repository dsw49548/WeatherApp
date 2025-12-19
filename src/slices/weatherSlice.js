import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {getCurrent, getForecast5} from '../api/openWeather';
import {normalizeCurrent, aggregateForecast} from '../utils/normalize';
import {mockCities} from '../data/mockData';

const CACHE_TTL = 10 * 60 * 1000;

const isDataFresh = (fetchedAt) => {
    if (!fetchedAt) return false;
    return Date.now() - fetchedAt < CACHE_TTL;
};

export const fetchCurrent = createAsyncThunk(
    'weather/fetchCurrent',
    async ({cityId, lat, lon}, {getState, rejectWithValue, dispatch}) => {
        const state = getState();
        const cached = state.weather.currentByCityId[cityId];
        if (cached && isDataFresh(cached.fetchedAt)) {
            return {cityId, data: cached, fromCache: true};
        }

        try {
            const apiData = await getCurrent(lat, lon);
            const normalized = normalizeCurrent(apiData);
            return {cityId, data: normalized, fromCache: false};
        } catch (error) {
            return rejectWithValue({cityId, error: error.message});
        }
    },
);

export const fetchForecast = createAsyncThunk(
    'weather/fetchForecast',
    async ({cityId, lat, lon}, {getState, rejectWithValue}) => {
        const state = getState();
        const cached = state.weather.forecastByCityId[cityId];
        if (cached && cached.length > 0 && cached[0]?.fetchedAt && isDataFresh(cached[0].fetchedAt)) {
            return {cityId, data: cached};
        }

        try {
            const apiData = await getForecast5(lat, lon);
            const aggregated = aggregateForecast(apiData);
            return {cityId, data: aggregated};
        } catch (error) {
            return rejectWithValue({cityId, error: error.message});
        }
    },
);

const initialState = {
    cities: mockCities,
    currentByCityId: {},
    forecastByCityId: {},
    statusByCityId: {},
    errorByCityId: {},
};

export const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        addCity(state, action) {
            const city = action.payload;
            if (!state.cities.find((c) => c.id === city.id)) {
                state.cities.push(city);
            }
        },
        clearError(state, action) {
            const cityId = action.payload;
            delete state.errorByCityId[cityId];
            state.statusByCityId[cityId] = 'idle';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCurrent.pending, (state, action) => {
                const cityId = action.meta.arg.cityId;
                state.statusByCityId[cityId] = 'loading';
                delete state.errorByCityId[cityId];
            })
            .addCase(fetchCurrent.fulfilled, (state, action) => {
                const {cityId, data} = action.payload;
                if (!state.currentByCityId[cityId] || !isDataFresh(state.currentByCityId[cityId]?.fetchedAt)) {
                    state.currentByCityId[cityId] = data;
                }
                state.statusByCityId[cityId] = 'succeeded';
            })
            .addCase(fetchCurrent.rejected, (state, action) => {
                const {cityId, error} = action.payload;
                state.statusByCityId[cityId] = 'failed';
                state.errorByCityId[cityId] = error;
            })
            .addCase(fetchForecast.pending, (state, action) => {
                const cityId = action.meta.arg.cityId;
                if (state.statusByCityId[cityId] !== 'loading') {
                    state.statusByCityId[cityId] = 'loading';
                }
            })
            .addCase(fetchForecast.fulfilled, (state, action) => {
                const {cityId, data} = action.payload;
                state.forecastByCityId[cityId] = data;
            })
            .addCase(fetchForecast.rejected, (state, action) => {
                const {cityId, error} = action.payload;
                state.statusByCityId[cityId] = 'failed';
                state.errorByCityId[cityId] = error;
            });
    },
});

export const {addCity, clearError} = weatherSlice.actions;
export default weatherSlice.reducer;