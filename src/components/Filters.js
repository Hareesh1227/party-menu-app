import React from "react";
import { Search, Leaf, Beef } from "lucide-react";
import styles from "./Filters.module.css";

export default function Filters({
  searchTerm,
  onSearchChange,
  vegFilter,
  onToggleVeg,
  nonVegFilter,
  onToggleNonVeg
}) {
  return (
    <div className={styles.container}>
      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search dishes..."
          className={styles.searchInput}
          value={searchTerm}
          onChange={onSearchChange}
        />
      </div>
      
      <div className={styles.buttons}>
        <button
          className={`${styles.button} ${
            vegFilter ? styles.buttonVegActive : styles.buttonVegInactive
          }`}
          onClick={onToggleVeg}
          aria-pressed={vegFilter}
        >
          <Leaf className="h-4 w-4" />
          Veg
        </button>
        <button
          className={`${styles.button} ${
            nonVegFilter ? styles.buttonNonVegActive : styles.buttonNonVegInactive
          }`}
          onClick={onToggleNonVeg}
          aria-pressed={nonVegFilter}
        >
          <Beef className="h-4 w-4" />
          Non-Veg
        </button>
      </div>
    </div>
  );
}