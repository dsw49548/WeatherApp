import './SearchBar.css';

export function SearchBar({value, onChange, onSubmit}) {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit();
        }
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                className="search-input"
                placeholder="Wyszukaj miasto..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <button type="submit" className="search-button">
                Szukaj
            </button>
        </form>
    );
}
