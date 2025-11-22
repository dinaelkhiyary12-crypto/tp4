import React from "react";

function RecipeItem(props) {
  return (
    <div className="recipe-card">
      {props.recipe.image && <img src={props.recipe.image} alt={props.recipe.name} className="recipe-img" />}
      <h3>{props.recipe.name}</h3>
      <span className="category">{props.recipe.category}</span>
      <p>{props.recipe.description}</p>
      <div className="ingredients">
        {props.recipe.ingredients.map((ing, i) => <span key={i} className="pill">{ing}</span>)}
      </div>
      <p>Difficulté : {"🔥".repeat(props.recipe.difficulty)}</p>
      <div className="actions">
        <button onClick={() => props.onEdit(props.recipe)}>Modifier</button>
        <button onClick={() => props.onDuplicate(props.recipe)}>Dupliquer</button>
        <button onClick={() => props.onDelete(props.recipe.id)}>Supprimer</button>
      </div>
    </div>
  );
}

export default RecipeItem;
