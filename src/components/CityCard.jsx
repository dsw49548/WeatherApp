import {Link} from 'react-router-dom';
import {WeatherIcon} from './WeatherIcon';
import {FavoriteButton} from './FavoriteButton';
import {formatTemp} from '../functions';
import './CityCard.css';

export function CityCard({city, current, unit, isLoading, hasError}) {
    let displayTemp = '—';
    let condition = '—';
    let icon = '01d';

    if (isLoading) {
        displayTemp = 'loading...';
    } else if (hasError) {
        displayTemp = 'error';
    } else if (current) {
        displayTemp = formatTemp(current.tempC, unit);
        condition = current.condition;
        icon = current.icon;
    }

    return (
        <Link to={`/details/${city.id}`} className="city-card-link">
            <div className="city-card">
                <div className="city-card-header">
                    <h3 className="city-name">{city.name}</h3>
                    <FavoriteButton cityId={city.id} />
                </div>
                <div className="city-card-content">
                    {!isLoading && !hasError && <WeatherIcon icon={icon} alt={condition} />}
                    <div className="city-card-info">
                        <div className="city-temp">
                            {displayTemp}
                            {!isLoading && !hasError && `°${unit}`}
                        </div>
                        <div className="city-condition">{condition}</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
