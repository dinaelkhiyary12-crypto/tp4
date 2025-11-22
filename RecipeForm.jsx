import React, { useState } from "react";

function RecipeForm(props) {
  // Initialiser le formulaire avec recipeToEdit si disponible, sinon valeurs par défaut
  const initialForm = props.recipeToEdit || {
    id: null,
    name: "",
    category: "Plat",
    ingredients: [""],
    difficulty: 1,
    description: "",
    image: ""
  };

  const [form, setForm] = useState(initialForm);

  // Quand recipeToEdit change, on met à jour le state (avec props)
  if (props.recipeToEdit && props.recipeToEdit.id !== form.id) {
    setForm(props.recipeToEdit);
  }

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleIngredientChange = (i, value) => {
    const updated = [...form.ingredients];
    updated[i] = value;
    setForm({ ...form, ingredients: updated });
  };

  const addIngredient = () =>
    setForm({ ...form, ingredients: [...form.ingredients, ""] });

  const removeIngredient = (i) =>
    setForm({
      ...form,
      ingredients: form.ingredients.filter((_, idx) => idx !== i)
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) props.onUpdate(form);
    else props.onAdd(form);
    props.onClose();
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit} className="modal-content">
        <h2>{form.id ? "Modifier recette" : "Nouvelle recette"}</h2>

        <input
          type="text"
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option>Entrée</option>
          <option>Plat</option>
          <option>Dessert</option>
          <option>Boisson</option>
        </select>

        <h4>Ingrédients :</h4>
        {form.ingredients.map((ing, i) => (
          <div key={i} className="ing-row">
            <input
              value={ing}
              onChange={(e) => handleIngredientChange(i, e.target.value)}
            />
            <button type="button" onClick={() => removeIngredient(i)}>
              Suppr
            </button>
          </div>
        ))}
        <button type="button" onClick={addIngredient}>
          + Ajouter ingrédient
        </button>

        <label>Difficulté : {form.difficulty}</label>
        <input
          type="range"
          min="1"
          max="5"
          value={form.difficulty}
          name="difficulty"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        <label>Image URL :</label>
        <input
          type="text"
          name="image"
          placeholder="Lien image"
          value={form.image}
          onChange={handleChange}
        />

        <div className="modal-actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={props.onClose}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

export default RecipeForm;
