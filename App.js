import React, { useState } from "react";
import MainPage from "./Components/MainPage";
import './App.css';

import SaladeImg from "./Components/Images/tacos.PNG";
import PouletImg from "./Components/Images/Image2.png";
import TiramisuImg from "./Components/Images/Image3.png";


const initialRecipes = [
  { id: 1, name: "Salade Méditerranéenne", category: "Entrée", ingredients: ["Tomates","Concombres","Olives noires","Feta","Huile d'olive","Origan"], difficulty: 2, description: "Une salade fraîche et légère inspirée des saveurs méditerranéennes.", image: SaladeImg },
  { id: 2, name: "Poulet au Citron", category: "Plat", ingredients: ["Poulet","Citron","Ail","Persil","Beurre","Sel et poivre"], difficulty: 3, description: "Un plat savoureux et parfumé au citron pour un repas équilibré.", image: PouletImg },
  { id: 3, name: "Tiramisu Classique", category: "Dessert", ingredients: ["Biscuits boudoirs","Mascarpone","Café","Cacao en poudre","Oeufs","Sucre"], difficulty: 4, description: "Le fameux tiramisu italien, onctueux et irrésistible.", image: TiramisuImg },
 ];

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);

  const addRecipe = (newRecipe) => {
    setRecipes([...recipes, { ...newRecipe, id: Date.now() }]);
  };

  return (
    <div>
      <MainPage recipes={recipes} addRecipe={addRecipe} />
    </div>
  );
}

export default App;
