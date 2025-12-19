import './WeatherIcon.css';

export function WeatherIcon({icon, alt}) {
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    return <img src={iconUrl} alt={alt} className="weather-icon" />;
}
