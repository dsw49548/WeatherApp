import {useSelector, useDispatch} from 'react-redux';
import {setUnit} from '../slices/preferencesSlice';
import './UnitSwitcher.css';

export function UnitSwitcher() {
    const unit = useSelector((state) => state.preferences.unit);
    const dispatch = useDispatch();

    return (
        <div className="unit-switcher">
            <button
                className={`unit-button ${unit === 'C' ? 'active' : ''}`}
                onClick={() => dispatch(setUnit('C'))}
            >
                °C
            </button>
            <button
                className={`unit-button ${unit === 'F' ? 'active' : ''}`}
                onClick={() => dispatch(setUnit('F'))}
            >
                °F
            </button>
            <button
                className={`unit-button ${unit === 'K' ? 'active' : ''}`}
                onClick={() => dispatch(setUnit('K'))}
            >
                K
            </button>
        </div>
    );
}
