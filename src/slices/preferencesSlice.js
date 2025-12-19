import {createSlice} from '@reduxjs/toolkit';

const STORAGE_KEY = 'weatherapp.preferences.v1';

const loadFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Failed to load preferences from localStorage:', error);
    }
    return null;
};

const saveToStorage = (state) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.error('Failed to save preferences to localStorage:', error);
    }
};

const initialState = {
    unit: 'C',
    favorites: [],
    ...loadFromStorage(),
};

export const preferencesSlice = createSlice({
    name: 'preferences',
    initialState,
    reducers: {
        setUnit(state, action) {
            state.unit = action.payload;
            saveToStorage(state);
        },
        toggleFavorite(state, action) {
            const cityId = action.payload;
            if (state.favorites.includes(cityId)) {
                state.favorites = state.favorites.filter((id) => id !== cityId);
            } else {
                state.favorites.push(cityId);
            }
            saveToStorage(state);
        },
    },
});

export const {setUnit, toggleFavorite} = preferencesSlice.actions;
export default preferencesSlice.reducer;
