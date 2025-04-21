import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import CategoryPicker from '../components/CategoryPicker';
import ColorPicker    from '../components/ColorPicker';
import '../forms.css';

export default function CreateCrewmate() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: '', age: '', category: 'Warrior', color: ''
  });

  const submit = async e => {
    e.preventDefault();
    await supabase
      .from('crewmates')
      .insert(form);
    nav('/');
  };

  return (
    <div className="form-container">
      <form onSubmit={submit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e=>setForm({...form, name:e.target.value})}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={e=>setForm({...form, age:+e.target.value})}
          required
        />

        <CategoryPicker
          value={form.category}
          onChange={cat=>setForm({...form, category:cat, color: ''})}
        />

        <ColorPicker
          category={form.category}
          value={form.color}
          onChange={col=>setForm({...form, color: col})}
        />

        <button type="submit">Create Crewmate</button>
      </form>
    </div>
  );
}
