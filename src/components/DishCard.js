import React from "react";
import { Plus, Minus } from "lucide-react";
import styles from "./DishCard.module.css";

export default function DishCard({ dish, count, onAdd, onRemove, onShowIngredients }) {
  return (
    <div className={styles.container}>
      {dish.image ? (
        <img src={dish.image} alt={dish.name} className={styles.image} />
      ) : (
        <div className={styles.imagePlaceholder} />
      )}
      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{dish.name}</h3>
            <p className={styles.description}>{dish.description}</p>
          </div>
          <span
            className={`${styles.typeBadge} ${
              dish.type.toLowerCase() === "veg" ? styles.typeVeg : styles.typeNonVeg
            }`}
          >
            {dish.type}
          </span>
        </div>
        <div className={styles.footer}>
          <button
            className={styles.ingredientsButton}
            onClick={() => onShowIngredients(dish.id)}
          >
            Ingredients
          </button>
          <div className={styles.counter}>
            {count > 0 && (
              <button className={styles.removeButton} onClick={() => onRemove(dish.id)}>
                <Minus className="h-4 w-4" />
              </button>
            )}
            {count > 0 && <span className={styles.count}>{count}</span>}
            <button className={styles.addButton} onClick={() => onAdd(dish.id)}>
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}