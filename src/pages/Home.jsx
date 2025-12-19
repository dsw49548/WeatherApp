import { useState, useMemo, useCallback } from 'react';
import { CityCard, SearchBar, UnitSwitcher } from '../components';
import { mockCities, mockCurrentWeather } from '../data/mockData';
import './Home.css';

export function Home({
    searchQuery,
    onSearchQueryChange,
    favorites,
    onToggleFavorite,
}) {
    const [unit, setUnit] = useState('C');

    const filteredCities = useMemo(() => {
        if (!searchQuery.trim()) {
            return mockCities;
        }
        const query = searchQuery.toLowerCase();
        return mockCities.filter(
            (city) => city.name.toLowerCase().includes(query),
        );
    }, [searchQuery]);

    const handleUnitChange = useCallback((newUnit) => {
        setUnit(newUnit);
    }, []);

    return (
        <div className="home">
            <div className="home-controls">
                <SearchBar
                    value={searchQuery}
                    onChange={onSearchQueryChange}
                />
                <UnitSwitcher unit={unit} onChange={handleUnitChange} />
            </div>
            <div className="cities-grid">
                {filteredCities.map((city) => (
                    <CityCard
                        key={city.id}
                        city={city}
                        current={mockCurrentWeather[city.id] || null}
                        unit={unit}
                        isFavorite={favorites.includes(city.id)}
                        onToggleFavorite={onToggleFavorite}
                    />
                ))}
            </div>
        </div>
    );
}