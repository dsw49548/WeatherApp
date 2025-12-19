import {useSelector, useDispatch} from 'react-redux';
import {useMemo, useCallback, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {ForecastDayCard, WeatherIcon, UnitSwitcher, FavoriteButton} from '../components';
import {fetchCurrent, fetchForecast, clearError} from '../slices/weatherSlice';
import {formatTemp} from '../functions';
import './Details.css';

export function Details() {
    const {cityId} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const unit = useSelector((state) => state.preferences.unit);
    const cities = useSelector((state) => state.weather.cities);
    const currentByCityId = useSelector((state) => state.weather.currentByCityId);
    const forecastByCityId = useSelector((state) => state.weather.forecastByCityId);
    const statusByCityId = useSelector((state) => state.weather.statusByCityId);
    const errorByCityId = useSelector((state) => state.weather.errorByCityId);

    const city = useMemo(() => {
        return cities.find((c) => c.id === cityId) || null;
    }, [cityId, cities]);

    const current = useMemo(() => {
        return cityId ? currentByCityId[cityId] || null : null;
    }, [cityId, currentByCityId]);

    const forecast = useMemo(() => {
        return cityId ? forecastByCityId[cityId] || [] : [];
    }, [cityId, forecastByCityId]);

    const status = statusByCityId[cityId] || 'idle';
    const error = errorByCityId[cityId];

    useEffect(() => {
        if (city) {
            if (!current || status === 'idle') {
                dispatch(fetchCurrent({cityId: city.id, lat: city.lat, lon: city.lon}));
            }
            if (forecast.length === 0) {
                dispatch(fetchForecast({cityId: city.id, lat: city.lat, lon: city.lon}));
            }
        }
    }, [city, current, forecast, dispatch, status]);

    const handleRetry = useCallback(() => {
        if (city) {
            dispatch(clearError(cityId));
            dispatch(fetchCurrent({cityId: city.id, lat: city.lat, lon: city.lon}));
            dispatch(fetchForecast({cityId: city.id, lat: city.lat, lon: city.lon}));
        }
    }, [city, cityId, dispatch]);

    const getWindDirection = useCallback((deg) => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(deg / 45) % 8;
        return directions[index];
    }, []);

    if (!city) {
        return (
            <div className="details">
                <button className="back-button" onClick={() => navigate(-1)}>
                    ← Back
                </button>
                <p>City not found</p>
            </div>
        );
    }

    if (status === 'loading' && !current) {
        return (
            <div className="details">
                <button className="back-button" onClick={() => navigate(-1)}>
                    ← Back
                </button>
                <div className="loading-state">
                    <p>Loading weather data...</p>
                </div>
            </div>
        );
    }

    if (status === 'failed' && error) {
        return (
            <div className="details">
                <button className="back-button" onClick={() => navigate(-1)}>
                    ← Back
                </button>
                <div className="error-state">
                    <p>Error: {error}</p>
                    <button className="retry-button" onClick={handleRetry}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!current) {
        return null;
    }

    return (
        <div className="details">
            <button className="back-button" onClick={() => navigate(-1)}>
                ← Back
            </button>
            <div className="details-header">
                <div className="details-header-left">
                    <h2 className="details-city-name">{city.name}</h2>
                    <FavoriteButton cityId={cityId} />
                </div>
                <UnitSwitcher />
            </div>
            <div className="details-current">
                <div className="current-main">
                    <WeatherIcon icon={current.icon} alt={current.condition} />
                    <div className="current-temp">
                        {formatTemp(current.tempC, unit)}°{unit}
                    </div>
                </div>
                <div className="current-condition">{current.condition}</div>
                <div className="current-details-grid">
                    <div className="detail-box">
                        <div className="detail-label">Precipitation</div>
                        <div className="detail-value">
                            {current.precipitation.popPct}%
                        </div>
                        <div className="detail-subvalue">
                            {current.precipitation.type !== 'none'
                                ? `${current.precipitation.amountMm.toFixed(1)} mm`
                                : 'No precipitation'}
                        </div>
                    </div>
                    <div className="detail-box">
                        <div className="detail-label">Wind</div>
                        <div className="detail-value">
                            {current.windSpeed.toFixed(1)} m/s
                        </div>
                        <div className="detail-subvalue">
                            {getWindDirection(current.windDeg)}
                        </div>
                    </div>
                    <div className="detail-box">
                        <div className="detail-label">Cloudiness</div>
                        <div className="detail-value">
                            {current.cloudinessPct}%
                        </div>
                    </div>
                </div>
            </div>
            <div className="details-forecast">
                <h3 className="forecast-title">5-Day Forecast</h3>
                {forecast.length > 0 ? (
                    <div className="forecast-grid">
                        {forecast.map((day) => (
                            <ForecastDayCard key={day.dateISO} day={day} unit={unit} />
                        ))}
                    </div>
                ) : (
                    <p>Loading forecast...</p>
                )}
            </div>
        </div>
    );
}