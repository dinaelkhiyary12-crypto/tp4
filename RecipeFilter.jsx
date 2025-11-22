import React from "react";

function RecipeFilter(props) {
  return (
    <div className="filter">
      <input type="text" placeholder="Rechercher par nom..." value={props.search} onChange={(e)=>
        props.setSearch(e.target.value)} />
      <select value={props.category} onChange={(e)=>props.setCategory(e.target.value)}>
        <option value="all">Toutes catégories</option>
        <option value="Entrée">Entrée</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}

export default RecipeFilter;
