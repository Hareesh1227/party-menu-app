import React from "react";
import DishCard from "./DishCard";
import styles from "./DishList.module.css";

export default function DishList({ dishes, selectedDishes, onAdd, onRemove, onShowIngredients }) {
  if (!dishes || dishes.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No dishes found matching your filters</p>
      </div>
    );
  }

  return (
    <div className={styles.gridContainer}>
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          count={selectedDishes[dish.id] || 0}
          onAdd={onAdd}
          onRemove={onRemove}
          onShowIngredients={onShowIngredients}
        />
      ))}
    </div>
  );
}