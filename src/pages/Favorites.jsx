import {useSelector, useDispatch} from 'react-redux';
import {useEffect} from 'react';
import {CityCard} from '../components';
import {fetchCurrent} from '../slices/weatherSlice';
import './Favorites.css';

export function Favorites() {
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.preferences.favorites);
    const unit = useSelector((state) => state.preferences.unit);
    const cities = useSelector((state) => state.weather.cities);
    const currentByCityId = useSelector((state) => state.weather.currentByCityId);
    const statusByCityId = useSelector((state) => state.weather.statusByCityId);

    const favoriteCities = cities.filter((city) => favorites.includes(city.id));

    useEffect(() => {
        favoriteCities.forEach((city) => {
            const status = statusByCityId[city.id];
            if (!status || status === 'idle') {
                dispatch(fetchCurrent({cityId: city.id, lat: city.lat, lon: city.lon}));
            }
        });
    }, [favoriteCities, dispatch, statusByCityId]);

    if (favoriteCities.length === 0) {
        return (
            <div className="favorites">
                <h2>Favorite Cities</h2>
                <p>You don't have any favorite cities yet. Add them by clicking the star icon next to a city.</p>
            </div>
        );
    }

    return (
        <div className="favorites">
            <h2>Favorite Cities</h2>
            <div className="favorites-grid">
                {favoriteCities.map((city) => {
                    const current = currentByCityId[city.id];
                    const status = statusByCityId[city.id];
                    const isLoading = status === 'loading' && !current;
                    const hasError = status === 'failed';

                    return (
                        <CityCard
                            key={city.id}
                            city={city}
                            current={current || null}
                            unit={unit}
                            isLoading={isLoading}
                            hasError={hasError}
                        />
                    );
                })}
            </div>
        </div>
    );
}