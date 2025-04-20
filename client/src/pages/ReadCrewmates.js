import { useEffect, useState } from 'react';
import { supabase } from '../client';
import CrewmateCard from '../components/CrewmateCard';

export default function ReadCrewmates() {
  const [crew, setCrew] = useState([]);

  useEffect(() => {
    (async()=>{
      const { data } = await supabase
        .from('crewmates')
        .select()
        .order('created_at', { ascending: false });
        
    setCrew(data || []); // Prevent error if data is null

    })();
  }, []);

  const remove = id => setCrew(crew.filter(c=>c.id!==id));

  return (
    <div className="grid">
      {crew.map(c=>(
        <CrewmateCard key={c.id} cm={c} onDelete={remove}/>
      ))}
    </div>
  );
}
