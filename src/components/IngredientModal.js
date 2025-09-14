import React from "react";
import { X } from "lucide-react";
import { dishesData } from "../data/mockDishes";

export default function IngredientModal({ dishId, onClose }) {
  const dish = dishesData.find(d => d.id === dishId);
  if (!dish) return null;

  // If ingredients array is missing, show a message
  const ingredients = dish.ingredients || ["Ingredients not available"];

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="ingredients-title">
      <div className="modal">
        <div className="header">
          <h3 id="ingredients-title" className="title">Ingredients</h3>
          <button
            className="closeButton"
            onClick={onClose}
            aria-label="Close ingredients modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="content">
          <h4 className="dishName">{dish.name}</h4>
          <p className="description">{dish.description}</p>
          <ul className="ingredientList">
            {ingredients.map((ingredient, index) => (
              <li key={index} className="ingredientItem">
                <div className="bullet" />
                <span className="ingredientText">{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer">
          <button
            className="closeModalButton"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}