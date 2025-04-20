import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

export default function CrewmateCard({ cm, onDelete }) {
  const nav = useNavigate();

  const deleteOne = async () => {
    await supabase.from('crewmates').delete().eq('id', cm.id);
    onDelete(cm.id);
  };

  return (
    <div className="card">
      <h3>{cm.name}</h3>
      <p>Age: {cm.age}</p>
      <p>Color: {cm.color}</p>
      <div className="actions">
        <Link to={`/crewmates/${cm.id}`}>View</Link>
        <button onClick={()=>nav(`/crewmates/${cm.id}/edit`)}>Edit</button>
        <button onClick={deleteOne}>Delete</button>
      </div>
    </div>
  );
}
