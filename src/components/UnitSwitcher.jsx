import './UnitSwitcher.css';

export function UnitSwitcher({unit, onChange}) {
    return (
        <div className="unit-switcher">
            <button
                className={`unit-button ${unit === 'C' ? 'active' : ''}`}
                onClick={() => onChange('C')}
            >
                °C
            </button>
            <button
                className={`unit-button ${unit === 'F' ? 'active' : ''}`}
                onClick={() => onChange('F')}
            >
                °F
            </button>
            <button
                className={`unit-button ${unit === 'K' ? 'active' : ''}`}
                onClick={() => onChange('K')}
            >
                K
            </button>
        </div>
    );
}
