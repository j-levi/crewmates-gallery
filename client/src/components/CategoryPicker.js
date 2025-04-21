import './CategoryPicker.css';

export default function CategoryPicker({ value, onChange }) {
  const categories = ['Warrior', 'Mage', 'Healer'];
  return (
    <div className="category-picker">
      {categories.map(cat => (
        <button
          type="button"
          key={cat}
          className={cat === value ? 'selected' : ''}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
