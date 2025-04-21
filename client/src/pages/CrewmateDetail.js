import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';
import '../forms.css';

export default function CrewmateDetail() {
  const { id } = useParams();
  const [cm, setCm] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single();
      setCm(data);
    })();
  }, [id]);

  if (!cm) return <p>Loading…</p>;

  return (
    <div className="form-container">
      <div style={{
        background:'#fff',
        padding:'2rem',
        borderRadius:'8px',
        boxShadow:'0 4px 16px rgba(0,0,0,0.05)',
        maxWidth: '400px',
        width:'100%'
      }}>
        <h1>{cm.name}</h1>
        <p><strong>Age:</strong> {cm.age}</p>
        <p><strong>Class:</strong> {cm.category}</p>
        <p><strong>Color:</strong> 
          <span style={{
            display:'inline-block',
            width:12,
            height:12,
            background: cm.color,
            borderRadius:'50%',
            margin:'0 0.5rem'
          }}></span>
          {cm.color}
        </p>
        <p><strong>Joined:</strong> {new Date(cm.created_at).toLocaleString()}</p>
        <Link to={`/crewmates/${id}/edit`}>
          <button style={{
            marginTop: '1rem',
            padding:'0.75rem 1rem',
            border:'none',
            borderRadius:4,
            background:'#0070f3',
            color:'#fff'
          }}>
            Edit Crewmate
          </button>
        </Link>
      </div>
    </div>
  );
}
