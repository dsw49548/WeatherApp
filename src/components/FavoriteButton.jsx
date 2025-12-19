import './FavoriteButton.css';

export function FavoriteButton({active, onClick}) {
    return (
        <button
            className={`favorite-button ${active ? 'active' : ''}`}
            onClick={onClick}
            aria-label={active ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
            ★
        </button>
    );
}
