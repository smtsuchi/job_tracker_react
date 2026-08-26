import React from 'react';
import '../css/ColorPicker.css';

// Drop-in replacement for react-color's <CirclePicker />, which is unmaintained and
// does not support React 18+. Same default Material palette, same onChange({ hex }) shape.
export const DEFAULT_COLORS = [
    '#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3',
    '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39',
    '#ffeb3b', '#ffc107', '#ff9800', '#ff5722', '#795548', '#607d8b',
];

const ColorPicker = ({ colors = DEFAULT_COLORS, color, onChange, circleSize = 28, circleSpacing = 14 }) => {
    const selected = (typeof color === 'string' ? color : color?.hex)?.toLowerCase();

    return (
        <div className='color-picker' style={{ gap: circleSpacing }}>
            {colors.map((hex) => (
                <button
                    key={hex}
                    type='button'
                    title={hex}
                    aria-label={hex}
                    aria-pressed={selected === hex.toLowerCase()}
                    className={`color-picker__swatch${selected === hex.toLowerCase() ? ' is-selected' : ''}`}
                    style={{ width: circleSize, height: circleSize, backgroundColor: hex, color: hex }}
                    onClick={() => onChange?.({ hex })}
                />
            ))}
        </div>
    );
};

export default ColorPicker;
