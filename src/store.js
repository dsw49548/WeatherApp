import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/query';
import logger from 'redux-logger';
import weatherReducer from './slices/weatherSlice';
import preferencesReducer from './slices/preferencesSlice';

const rootReducer = combineReducers({
    weather: weatherReducer,
    preferences: preferencesReducer,
});

const store = configureStore({
    reducer: rootReducer,
    middleware(getDefaultMiddleware) {
        return process.env.NODE_ENV === 'development'
            ? getDefaultMiddleware().concat(logger)
            : getDefaultMiddleware();
    },
});

setupListeners(store.dispatch);

export {store};
