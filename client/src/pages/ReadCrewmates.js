import { useEffect, useState } from 'react';
import { supabase } from '../client';
import CrewmateCard from '../components/CrewmateCard';

export default function ReadCrewmates() {
  const [crew, setCrew] = useState([]);
  const [stats, setStats] = useState({});
  const [success, setSuccess] = useState(0);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('crewmates')
        .select()
        .order('created_at', { ascending: false });
      const list = data || [];
      setCrew(list);

      // --- compute summary stats ---
      const total = list.length;
      const byCategory = list.reduce((acc, c) => {
        acc[c.category] = (acc[c.category]||0) + 1;
        return acc;
      }, {});
      setStats({
        total,
        percentWarrior: ((byCategory.Warrior||0)/total*100).toFixed(0),
        percentMage:    ((byCategory.Mage||0)/total*100).toFixed(0),
        percentHealer:  ((byCategory.Healer||0)/total*100).toFixed(0),
      });

      // --- simple “success” metric: avg age × crew size ---
      const avgAge = total
        ? list.reduce((sum, c)=>sum + c.age, 0)/total
        : 0;
      setSuccess(Math.round(avgAge * total));
    })();
  }, []);

  return (
    <>
      <div className="stats-banner" style={{
        background: success > 100 ? '#2a9d8f' : '#e63946',
        color: '#fff'
      }}>
        <p>Total Crewmates: {stats.total}</p>
        <p>Warriors: {stats.percentWarrior}%  Mages: {stats.percentMage}%  Healers: {stats.percentHealer}%</p>
        <p>Success Score: {success}</p>
      </div>

      <div className="grid">
        {crew.map(c=>(
          <CrewmateCard key={c.id} cm={c} onDelete={id=>setCrew(crew.filter(x=>x.id!==id))}/>
        ))}
      </div>
    </>
  );
}
