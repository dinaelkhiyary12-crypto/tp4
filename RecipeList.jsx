import React from "react";
import RecipeItem from "./RecipeItem";

function RecipeList(props) {
  return (
    <div className="recipe-list">
      {props.recipes.length === 0 && <p>Aucune recette trouvée</p>}
      {props.recipes.map((r) => (
        <RecipeItem
          key={r.id}
          recipe={r}
          onDelete={props.onDelete}
          onEdit={props.onEdit}
          onDuplicate={props.onDuplicate}
        />
      ))}
    </div>
  );
}

export default RecipeList;
