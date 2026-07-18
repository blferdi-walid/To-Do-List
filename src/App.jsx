import './App.css'
import LabTabs from './Links'
import ListALLMessions from './ListALLMessions'
import { useState } from 'react';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {
  const [missions, setMissions] = useState([
    {
      IdMeSion: 1,
      title: "قراءة كتاب",
      description: "انجاز قبل نهاية الشهر",
      status: "not done",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    }
  ]);

  const [newMission, setNewMission] = useState({
    title: '',
    description: ''
  });

  const [filter, setFilter] = useState('all');

  const handleNewMission = (e) => {
    e.preventDefault();
    if (newMission.title && newMission.description) {
      const mission = {
        IdMeSion: missions.length + 1,
        title: newMission.title,
        description: newMission.description,
        status: "not done",
        date: new Date().toLocaleDateString(),
      };
      setMissions([...missions, mission]);
      setNewMission({ title: '', description: '' });
    }
  };

  const filteredMissions = missions.filter(mission => {
    if (filter === 'all') return true;
    return mission.status === filter;
  });

  return (
    <div className="App">
      <h1>مهامي</h1>
      <hr className='hr'/>

      <div className='container' style={{display: 'flex', alignItems: 'center', flexDirection: 'column', width: '90%'}}>
        <LabTabs onFilterChange={setFilter} />
        <ListALLMessions 
          missions={filteredMissions}
          setMissions={setMissions}
        />
      </div>

      <form className="NewMession" onSubmit={handleNewMission}>
        <input 
          value={newMission.title}
          onChange={(e) => setNewMission({ ...newMission, title: e.target.value })}
          type="text" 
          placeholder="Add New Mission Title"
          required
        />
        
        <input 
          value={newMission.description}
          onChange={(e) => setNewMission({ ...newMission, description: e.target.value })}
          type="text" 
          placeholder="Add New Mission Description"
          required
        />
        <button type="submit" className="AddMession">اضافة مهمة جديدة</button>
      </form>
    </div>
  )
}

export default App