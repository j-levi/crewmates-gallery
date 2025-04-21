import './ColorPicker.css';

// mapping category → allowed colors
const COLORS_BY_CAT = {
  Warrior: ['red','blue'],
  Mage:    ['purple','blue'],
  Healer:  ['green','yellow']
};

export default function ColorPicker({ category, value, onChange }) {
  const options = COLORS_BY_CAT[category] || [];
  return (
    <div className="color-picker">
      {options.map(c => (
        <button
          type="button"
          key={c}
          className={`${c} ${c === value ? 'selected' : ''}`}
          onClick={() => onChange(c)}
        />
      ))}
    </div>
  );
}
