import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import ColorPicker from '../components/ColorPicker';

export default function CreateCrewmate() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', age:'', color:'red' });

  const submit = async e => {
    e.preventDefault();
    await supabase.from('crewmates').insert(form);
    nav('/');
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})}
        required
      />
      <input
        type="number"
        placeholder="Age"
        value={form.age}
        onChange={e=>setForm({...form,age:+e.target.value})}
        required
      />
      <ColorPicker
        value={form.color}
        onChange={c=>setForm({...form,color:c})}
      />
      <button type="submit">Create</button>
    </form>
  );
}
