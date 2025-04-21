import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import './CrewmateCard.css';

export default function CrewmateCard({ cm, onDelete }) {
  const nav = useNavigate();
  const remove = async () => {
    await supabase.from('crewmates').delete().eq('id', cm.id);
    onDelete(cm.id);
  };

  return (
    <div className="card">
      <h3>{cm.name}</h3>
      <p><strong>Age:</strong> {cm.age}</p>
      <p><strong>Color:</strong> 
        <span className={`swatch ${cm.color}`}></span> {cm.color}
      </p>
      <p><strong>Class:</strong> {cm.category}</p>
      <div className="actions">
        <Link to={`/crewmates/${cm.id}`}>View</Link>
        <button onClick={()=>nav(`/crewmates/${cm.id}/edit`)}>Edit</button>
        <button className="delete" onClick={remove}>Delete</button>
      </div>
    </div>
  );
}
