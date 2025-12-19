import { useSelector, useDispatch } from 'react-redux';
import { useMemo, useState, useEffect, useCallback } from 'react';
import { CityCard, SearchBar, UnitSwitcher } from '../components';
import { fetchCurrent, addCity } from '../slices/weatherSlice';
import { geocodeCity } from '../api/openWeather';
import './Home.css';

export function Home({ searchQuery, onSearchQueryChange }) {
    const dispatch = useDispatch();
    const unit = useSelector((state) => state.preferences.unit);
    const cities = useSelector((state) => state.weather.cities);
    const currentByCityId = useSelector((state) => state.weather.currentByCityId);
    const statusByCityId = useSelector((state) => state.weather.statusByCityId);
    const [searchCandidates, setSearchCandidates] = useState([]);
    const [showCandidates, setShowCandidates] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        cities.forEach((city) => {
            const status = statusByCityId[city.id];
            const current = currentByCityId[city.id];
            if (!current || (!status || status === 'idle')) {
                dispatch(fetchCurrent({ cityId: city.id, lat: city.lat, lon: city.lon }));
            }
        });
    }, [cities, dispatch]);

    const filteredCities = useMemo(() => {
        if (!searchQuery.trim()) {
            return cities;
        }
        const query = searchQuery.toLowerCase();
        return cities.filter((city) => city.name.toLowerCase().includes(query));
    }, [searchQuery, cities]);

    const performGeocoding = useCallback(async (query) => {
        if (!query.trim() || query.length < 2) {
            setSearchCandidates([]);
            setShowCandidates(false);
            return;
        }

        setIsSearching(true);
        try {
            const candidates = await geocodeCity(query);
            setSearchCandidates(candidates);
            setShowCandidates(true);
        } catch (error) {
            console.error('Geocoding error:', error);
            setSearchCandidates([]);
            setShowCandidates(false);
        } finally {
            setIsSearching(false);
        }
    }, []);

    useEffect(() => {
        if (filteredCities.length === 0 && searchQuery.trim().length >= 2) {
            const timeoutId = setTimeout(() => {
                performGeocoding(searchQuery);
            }, 500);
            return () => clearTimeout(timeoutId);
        } else {
            setShowCandidates(false);
            setSearchCandidates([]);
        }
    }, [searchQuery, filteredCities.length, performGeocoding]);

    const handleSearchSubmit = async () => {
        if (!searchQuery.trim()) return;
        await performGeocoding(searchQuery);
    };

    const handleSelectCandidate = (candidate) => {
        dispatch(addCity(candidate));
        dispatch(fetchCurrent({ cityId: candidate.id, lat: candidate.lat, lon: candidate.lon }));
        setShowCandidates(false);
        onSearchQueryChange('');
        setSearchCandidates([]);
    };

    const handleClearSearch = () => {
        onSearchQueryChange('');
        setShowCandidates(false);
        setSearchCandidates([]);
    };

    return (
        <div className="home">
            <div className="home-controls">
                <div className="search-wrapper">
                    <SearchBar
                        value={searchQuery}
                        onChange={onSearchQueryChange}
                        onSubmit={handleSearchSubmit}
                        onClear={handleClearSearch}
                    />
                    {showCandidates && (searchCandidates.length > 0 || isSearching) && (
                        <div className="candidates-list">
                            {isSearching ? (
                                <div className="candidate-item candidate-loading">Searching...</div>
                            ) : (
                                searchCandidates.map((candidate) => (
                                    <button
                                        key={candidate.id}
                                        className="candidate-item"
                                        onClick={() => handleSelectCandidate(candidate)}
                                    >
                                        {candidate.name}, {candidate.country}
                                    </button>
                                ))
                            )}
                        </div>
                    )}
                </div>
                <UnitSwitcher />
            </div>
            {filteredCities.length === 0 && searchQuery.trim() && !showCandidates && !isSearching ? (
                <div className="no-results">
                    <p>No results</p>
                </div>
            ) : (
                <div className="cities-grid">
                    {filteredCities.map((city) => {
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
            )}
        </div>
    );
}