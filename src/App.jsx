import {useState} from 'react';
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import {Home} from './pages/Home';
import {Details} from './pages/Details';
import {Favorites} from './pages/Favorites';
import './App.css';

const App = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState([]);

    const handleToggleFavorite = (cityId) => {
        setFavorites((prev) =>
            prev.includes(cityId)
                ? prev.filter((id) => id !== cityId)
                : [...prev, cityId],
        );
    };

    return (
        <Router>
            <div className="App">
                <header>
                    <h1>Weather App</h1>
                    <nav className="header-nav">
                        <Link to="/" className="nav-link">
                            Strona główna
                        </Link>
                        <Link to="/favorites" className="nav-link">
                            Ulubione
                        </Link>
                    </nav>
                </header>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Home
                                searchQuery={searchQuery}
                                onSearchQueryChange={setSearchQuery}
                                favorites={favorites}
                                onToggleFavorite={handleToggleFavorite}
                            />
                        }
                    />
                    <Route path="/details/:cityId" element={<Details />} />
                    <Route path="/favorites" element={<Favorites />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
