import './ColorPicker.css';

export default function ColorPicker({ value, onChange }) {
    const colors = ['red','green','blue','yellow','purple'];
    return (
      <div className="color-picker">
        {colors.map(c => (
          <button
            key={c}
            className={c === value ? 'selected' : ''}
            onClick={()=>onChange(c)}
          >{c}</button>
        ))}
      </div>
    );
  }
  