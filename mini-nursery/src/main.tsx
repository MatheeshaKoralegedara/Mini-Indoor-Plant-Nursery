import { StrictMode } from 'react'; 
import { createRoot } from 'react-dom/client'; 
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap.bundle.min'; 
import './index.css'; 
import App from './App.tsx'; 
import type { Plant } from './components/types.ts' 
 
const plants: Plant[] = [ 
  { 
    id: 1, 
    name: "Snake Plant", 
    scientific: "Sansevieria trifasciata", 
    difficulty: "Easy", 
    light: "Low", 
    water: "Low", 
    rarity: "Common", 
    description: "A hardy, low-maintenance plant perfect for beginners. Thrives on neglect and purifies air effectively." 
  }, 
  { 
    id: 2, 
    name: "Monstera Deliciosa", 
    scientific: "Monstera deliciosa", 
    difficulty: "Medium", 
    light: "Bright", 
    water: "Moderate", 
     rarity: "Uncommon", 
    description: "Popular tropical plant with distinctive split leaves. Needs moderate care and bright indirect light." 
  }, 
  { 
    id: 3, 
    name: "Fiddle Leaf Fig", 
    scientific: "Ficus lyrata", 
    difficulty: "Hard", 
    light: "Bright", 
    water: "Moderate", 
    rarity: "Rare", 
    description: "Stunning statement plant with large violin-shaped leaves. Requires consistent care and environment." 
  }, 
  { 
    id: 4, 
    name: "Pothos", 
    scientific: "Epipremnum aureum", 
    difficulty: "Easy", 
    light: "Medium", 
    water: "Moderate", 
    rarity: "Common", 
    description: "Versatile trailing plant that adapts to various conditions. Great for hanging baskets or shelves." 
  } 
]; 
 
createRoot(document.getElementById('root')!).render( 
  <StrictMode> 
    <App plants={plants} /> 
  </StrictMode>, 
); 
