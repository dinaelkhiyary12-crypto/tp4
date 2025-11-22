import React, { useState } from "react";
import RecipeFilter from "./RecipeFilter";
import RecipeList from "./RecipeList";
import RecipeForm from "./RecipeForm";
import Pagination from "./Pagination";
import Aide from "./Aide";

function MainPage(props) {
  const [recipes,setRecipes] = useState(props.recipes);
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("all");
  const [currentPage,setCurrentPage] = useState(1);
  const itemsPerPage = 2;
  const [showForm,setShowForm] = useState(false);
  const [recipeToEdit,setRecipeToEdit] = useState(null);

  const addRecipe = (newRecipe) =>
    { const finalRecipe = {...newRecipe,id:Date.now()};
  setRecipes([...recipes,finalRecipe]); props.addRecipe(finalRecipe); };
  const updateRecipe = (updatedRecipe) =>
    { setRecipes(recipes.map(r=>r.id===updatedRecipe.id?updatedRecipe:r)); };
  const deleteRecipe = (id) =>
    { setRecipes(recipes.filter(r=>r.id!==id)); };
  const duplicateRecipe = (recipe) =>
    { const copy = {...recipe,id:Date.now()}; setRecipes([...recipes,copy]); };

  const filteredRecipes = recipes.filter(r=>
    r.name.toLowerCase().includes(search.toLowerCase())&&(category==="all"||r.category===category));
  const start = (currentPage-1)*itemsPerPage;
  const paginated = filteredRecipes.slice(start,start+itemsPerPage);
  const totalPages = Math.ceil(filteredRecipes.length/itemsPerPage);

  return (
    <div className="main-page">
      <h1> Creative Recipe Builder</h1>
      <RecipeFilter search={search} category={category} setSearch={setSearch} setCategory={setCategory} />
      <button className="btn-create" onClick={()=>
        {setRecipeToEdit(null); setShowForm(true);}}>+ Créer une nouvelle recette</button>
      <div className ="aa"><RecipeList recipes={paginated} onDelete={deleteRecipe} onEdit={(recipe)=>
        {setRecipeToEdit(recipe); setShowForm(true);}} onDuplicate={duplicateRecipe} />
        <Aide /></div>
      <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
      
      {showForm && <RecipeForm onClose={()=>
        setShowForm(false)} onAdd={addRecipe} onUpdate={updateRecipe} recipeToEdit={recipeToEdit} />}
    </div>
  ); 
}

export default MainPage;
