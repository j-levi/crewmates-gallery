import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import ColorPicker from '../components/ColorPicker';

export default function EditCrewmate() {
  const { id }   = useParams();
  const nav      = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('crewmates')       // ← lowercase here
        .select()
        .eq('id', id)
        .single();
      setForm(data);
    })();
  }, [id]);

  if (!form) return <p>Loading…</p>;  // ← guard

  const update = async e => {
    e.preventDefault();
    await supabase
      .from('crewmates')         // ← lowercase here
      .update({ name: form.name, age: form.age, color: form.color })
      .eq('id', id);
    nav('/');
  };

  return (
    <form onSubmit={update}>
      <input
        value={form.name}
        onChange={e=>setForm({...form, name: e.target.value})}
        required
      />
      <input
        type="number"
        value={form.age}
        onChange={e=>setForm({...form, age: +e.target.value})}
        required
      />
      <ColorPicker
        value={form.color}
        onChange={c=>setForm({...form, color: c})}
      />
      <button type="submit">Save</button>
    </form>
  );
}
