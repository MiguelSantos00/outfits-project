import { useState, useRef, useEffect } from 'react';
import './styles/ColorPicker.css';

export default function ColorPicker({ colors, selectedColorId, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const selectedColor = colors.find(c => c.id.toString() === selectedColorId);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getColorHex = (color) => {
    return color.hex_code || color.hex || '#e0e0e0';
  };

  return (
    <div className="color-picker" ref={dropdownRef}>
      <button
        type="button"
        className="color-picker-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="color-preview">
          {selectedColor && (
            <div
              className="color-swatch"
              style={{ backgroundColor: getColorHex(selectedColor) }}
            />
          )}
          <span className="color-name">
            {selectedColor?.name || 'Select Color'}
          </span>
        </div>
        <span className="color-picker-arrow">▼</span>
      </button>

      {isOpen && (
        <div className="color-picker-dropdown">
          <div className="color-grid">
            {colors.map((color) => (
              <button
                key={color.id}
                type="button"
                className={`color-option ${selectedColorId === color.id.toString() ? 'selected' : ''}`}
                onClick={() => {
                  onChange(color.id.toString());
                  setIsOpen(false);
                }}
                title={color.name}
              >
                <div
                  className="color-option-swatch"
                  style={{ backgroundColor: getColorHex(color) }}
                />
                <span className="color-option-name">{color.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}