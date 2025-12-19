import {WeatherIcon} from './WeatherIcon';
import {formatTemp} from '../functions';
import './ForecastDayCard.css';

export function ForecastDayCard({day, unit}) {
    const date = new Date(day.dateISO);
    const dayName = date.toLocaleDateString('en-US', {weekday: 'short'});
    const dayNumber = date.getDate();

    const getWindDirection = (deg) => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(deg / 45) % 8;
        return directions[index];
    };

    return (
        <div className="forecast-day-card">
            <div className="forecast-day-header">
                <div className="forecast-day-name">{dayName}</div>
                <div className="forecast-day-number">{dayNumber}</div>
            </div>
            <WeatherIcon icon={day.icon} alt={day.condition} />
            <div className="forecast-temps">
                <span className="forecast-temp-max">
                    {formatTemp(day.tempMaxC, unit)}°{unit}
                </span>
                <span className="forecast-temp-min">
                    {formatTemp(day.tempMinC, unit)}°{unit}
                </span>
            </div>
            <div className="forecast-condition">{day.condition}</div>
            <div className="forecast-details">
                <div className="forecast-detail-item">
                    <span className="detail-label">Precipitation:</span>
                    <span className="detail-value">
                        {day.precipitation.popPct}%{' '}
                        {day.precipitation.type !== 'none'
                            ? `(${day.precipitation.amountMm.toFixed(1)} mm)`
                            : ''}
                    </span>
                </div>
                <div className="forecast-detail-item">
                    <span className="detail-label">Wind:</span>
                    <span className="detail-value">
                        {day.windSpeedAvg.toFixed(1)} m/s
                    </span>
                </div>
                <div className="forecast-detail-item">
                    <span className="detail-label">Cloudiness:</span>
                    <span className="detail-value">
                        {day.cloudinessAvgPct}%
                    </span>
                </div>
            </div>
        </div>
    );
}
