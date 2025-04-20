import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

export default function CrewmateDetail() {
  const { id } = useParams();
  const [cm, setCm] = useState(null);

  useEffect(() => {
    (async()=>{
      const { data } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single();
      setCm(data);
    })();
  }, [id]);

  if (!cm) return null;
  return (
    <div>
      <h1>{cm.name}</h1>
      <p>Age: {cm.age}</p>
      <p>Color: {cm.color}</p>
      <p>Joined: {new Date(cm.created_at).toLocaleString()}</p>
      <Link to={`/crewmates/${id}/edit`}>Edit</Link>
    </div>
  );
}
