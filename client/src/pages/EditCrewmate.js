import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import CategoryPicker from '../components/CategoryPicker';
import ColorPicker    from '../components/ColorPicker';
import '../forms.css';

export default function EditCrewmate() {
  const { id }   = useParams();
  const nav      = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single();
      setForm(data);
    })();
  }, [id]);

  if (!form) return <p>Loading…</p>;

  const update = async e => {
    e.preventDefault();
    await supabase
      .from('crewmates')
      .update({
        name: form.name,
        age: form.age,
        category: form.category,
        color: form.color
      })
      .eq('id', id);
    nav('/');
  };

  return (
    <div className="form-container">
      <form onSubmit={update}>
        <input
          value={form.name}
          onChange={e=>setForm({...form, name:e.target.value})}
          required
        />

        <input
          type="number"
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

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
