import {Link} from 'react-router-dom';
import {WeatherIcon} from './WeatherIcon';
import {FavoriteButton} from './FavoriteButton';
import {formatTemp} from '../functions';
import './CityCard.css';

export function CityCard({
    city,
    current,
    unit,
    isFavorite,
    onToggleFavorite,
}) {
    const displayTemp = current ? formatTemp(current.tempC, unit) : '—';
    const condition = current?.condition || '—';
    const icon = current?.icon || '01d';

    return (
        <Link to={`/details/${city.id}`} className="city-card-link">
            <div className="city-card">
                <div className="city-card-header">
                    <h3 className="city-name">{city.name}</h3>
                    <FavoriteButton
                        active={isFavorite}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onToggleFavorite(city.id);
                        }}
                    />
                </div>
                <div className="city-card-content">
                    <WeatherIcon icon={icon} alt={condition} />
                    <div className="city-card-info">
                        <div className="city-temp">
                            {displayTemp}°{unit}
                        </div>
                        <div className="city-condition">{condition}</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
