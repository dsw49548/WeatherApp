import {useState, useMemo, useCallback} from 'react';
import {useParams, Link} from 'react-router-dom';
import {ForecastDayCard, WeatherIcon, UnitSwitcher} from '../components';
import {mockCities, mockCurrentWeather, mockForecast} from '../data/mockData';
import {formatTemp} from '../functions';
import './Details.css';

export function Details() {
    const {cityId} = useParams();
    const [unit, setUnit] = useState('C');

    const city = useMemo(() => {
        return mockCities.find((c) => c.id === cityId) || null;
    }, [cityId]);

    const current = useMemo(() => {
        return cityId ? mockCurrentWeather[cityId] || null : null;
    }, [cityId]);

    const forecast = useMemo(() => {
        return cityId ? mockForecast[cityId] || [] : [];
    }, [cityId]);

    const handleUnitChange = useCallback((newUnit) => {
        setUnit(newUnit);
    }, []);

    const getWindDirection = useCallback((deg) => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(deg / 45) % 8;
        return directions[index];
    }, []);

    if (!city || !current) {
        return (
            <div className="details">
                <Link to="/" className="back-button">
                    ← Wróć
                </Link>
                <p>Miasto nie znalezione</p>
            </div>
        );
    }

    return (
        <div className="details">
            <Link to="/" className="back-button">
                ← Wróć
            </Link>
            <div className="details-header">
                <h2 className="details-city-name">{city.name}</h2>
                <UnitSwitcher unit={unit} onChange={handleUnitChange} />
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
                        <div className="detail-label">Opady</div>
                        <div className="detail-value">
                            {current.precipitation.popPct}%
                        </div>
                        <div className="detail-subvalue">
                            {current.precipitation.type !== 'none'
                                ? `${current.precipitation.amountMm.toFixed(1)} mm`
                                : 'Brak opadów'}
                        </div>
                    </div>
                    <div className="detail-box">
                        <div className="detail-label">Wiatr</div>
                        <div className="detail-value">
                            {current.windSpeed.toFixed(1)} m/s
                        </div>
                        <div className="detail-subvalue">
                            {getWindDirection(current.windDeg)}
                        </div>
                    </div>
                    <div className="detail-box">
                        <div className="detail-label">Zachmurzenie</div>
                        <div className="detail-value">
                            {current.cloudinessPct}%
                        </div>
                    </div>
                </div>
            </div>
            <div className="details-forecast">
                <h3 className="forecast-title">Prognoza 5 dni</h3>
                <div className="forecast-grid">
                    {forecast.map((day) => (
                        <ForecastDayCard key={day.dateISO} day={day} unit={unit} />
                    ))}
                </div>
            </div>
        </div>
    );
}