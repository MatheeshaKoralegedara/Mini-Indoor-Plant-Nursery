import { useState } from 'react'; 
import type { Plant } from './components/types' 
import PlantList from './components/PlantList'; 
import PlantCard from './components/PlantCard'; 
import PlantForm from './components/PlantForm'; 
 
interface AppProps { 
  plants: Plant[]; 
} 
 
function App({ plants }: AppProps) { 
  const [selectedId, setSelectedId] = useState<number | 
null>(plants.length > 0 ? plants[0].id : null); 
 
  const selectedPlant = plants.find(p => p.id === selectedId) || null; 
 
  return ( 
    <div className="container-fluid py-4"> 
      <h1 className="text-center mb-4">🌱 Mini Nursery</h1> 
       
      <div className="row"> 
        {/* Left Column - Plant List */} 
        <div className="col-md-4"> 
          <div className="mb-3"> 
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search plants (UI-only)" 
              disabled 
            /> 
          </div> 
           
          <PlantList 
            plants={plants} 
            selectedId={selectedId} 
            onSelect={setSelectedId}
              /> 
           
          <div className="alert alert-info mt-3" role="alert"> 
            <strong>Reset Selection (UI-only)</strong> 
            <p className="mb-0 small">No settings to reset</p> 
          </div> 
        </div> 
 
        {/* Right Column - Form and Featured Plant */} 
        <div className="col-md-8"> 
          <PlantForm /> 
           
          {selectedPlant && ( 
            <> 
              <h5 className="mb-3">Featured Plant</h5> 
              <PlantCard plant={selectedPlant} /> 
            </> 
          )} 
        </div> 
      </div> 
    </div> 
  ); 
} 
 
export default App;