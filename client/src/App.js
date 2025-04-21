import { Routes, Route, Link } from 'react-router-dom';
import ReadCrewmates   from './pages/ReadCrewmates';
import CreateCrewmate  from './pages/CreateCrewmate';
import CrewmateDetail  from './pages/CrewmateDetail';
import EditCrewmate    from './pages/EditCrewmate';
import './App.css';

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">My Crew</Link>
        <Link to="/create">+ New Crewmate</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ReadCrewmates/>}/>
        <Route path="/create" element={<CreateCrewmate/>}/>
        <Route path="/crewmates/:id" element={<CrewmateDetail/>}/>
        <Route path="/crewmates/:id/edit" element={<EditCrewmate/>}/>
      </Routes>
    </>
  );
}
