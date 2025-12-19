import {useSelector, useDispatch} from 'react-redux';
import {toggleFavorite} from '../slices/preferencesSlice';
import './FavoriteButton.css';

export function FavoriteButton({cityId, active, onClick}) {
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.preferences.favorites);
    const isActive = cityId ? favorites.includes(cityId) : active;

    const handleClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (cityId) {
            dispatch(toggleFavorite(cityId));
        } else if (onClick) {
            onClick(e);
        }
    };

    return (
        <button
            className={`favorite-button ${isActive ? 'active' : ''}`}
            onClick={handleClick}
            aria-label={isActive ? 'Remove from favorites' : 'Add to favorites'}
        >
            ★
        </button>
    );
}
