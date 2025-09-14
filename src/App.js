import React, { useState, useEffect } from "react";
import { categories, dishesData } from "./data/mockDishes";
import DishList from "./components/DishList";
import Filters from "./components/Filters";
import IngredientModal from "./components/IngredientModal";
import "./App.css";

export default function PartyMenuApp() {
  // State management
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState({});
  const [showIngredients, setShowIngredients] = useState(null);
  
  // Filter dishes based on category, search, and type filters
  const filteredDishes = dishesData.filter(dish => {
    const matchesCategory = dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = (vegFilter && dish.type === "Veg") || (nonVegFilter && dish.type === "Non-Veg");
    
    return matchesCategory && matchesSearch && matchesType;
  });
  
  // Calculate summary counts
  const starterCount = dishesData
    .filter(dish => dish.category === "Starter" && selectedDishes[dish.id])
    .reduce((sum, dish) => sum + (selectedDishes[dish.id] || 0), 0);
    
  const mainCourseCount = dishesData
    .filter(dish => dish.category === "Main Course" && selectedDishes[dish.id])
    .reduce((sum, dish) => sum + (selectedDishes[dish.id] || 0), 0);
    
  const dessertCount = dishesData
    .filter(dish => dish.category === "Dessert" && selectedDishes[dish.id])
    .reduce((sum, dish) => sum + (selectedDishes[dish.id] || 0), 0);
    
  const sidesCount = dishesData
    .filter(dish => dish.category === "Sides" && selectedDishes[dish.id])
    .reduce((sum, dish) => sum + (selectedDishes[dish.id] || 0), 0);
    
  const totalCount = Object.values(selectedDishes).reduce((sum, count) => sum + count, 0);
  
  // Dish selection handlers
  const handleAddDish = (dishId) => {
    setSelectedDishes(prev => ({
      ...prev,
      [dishId]: (prev[dishId] || 0) + 1
    }));
  };
  
  const handleRemoveDish = (dishId) => {
    setSelectedDishes(prev => {
      const currentCount = prev[dishId] || 0;
      if (currentCount <= 1) {
        const newState = { ...prev };
        delete newState[dishId];
        return newState;
      }
      return {
        ...prev,
        [dishId]: currentCount - 1
      };
    });
  };
  
  // Reset search term when category changes
  useEffect(() => {
    setSearchTerm("");
  }, [activeCategory]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-amber-900">Party Menu Selection</h1>
          <p className="text-amber-700 mt-2">Choose dishes for your perfect party menu</p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(category => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-amber-600 text-white hover:bg-amber-700'
                      : 'bg-white text-amber-800 border border-amber-300 hover:bg-amber-50'
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* Search and Filters */}
            <Filters
              searchTerm={searchTerm}
              onSearchChange={e => setSearchTerm(e.target.value)}
              vegFilter={vegFilter}
              onToggleVeg={() => setVegFilter(v => !v)}
              nonVegFilter={nonVegFilter}
              onToggleNonVeg={() => setNonVegFilter(nv => !nv)}
            />
            
            {/* Dish List */}
            <DishList
              dishes={filteredDishes}
              selectedDishes={selectedDishes}
              onAdd={handleAddDish}
              onRemove={handleRemoveDish}
              onShowIngredients={setShowIngredients}
            />
          </div>
          
          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6 border border-gray-200">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">Menu Summary</h2>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600">Starters</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    {starterCount}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600">Main Courses</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    {mainCourseCount}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600">Desserts</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    {dessertCount}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-gray-600">Sides</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    {sidesCount}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-amber-200">
                  <span className="font-bold text-gray-900">Total Dishes</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-600 text-white">
                    {totalCount}
                  </span>
                </div>
                
                <button className="w-full mt-6 py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors">
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Ingredients Modal */}
      {showIngredients && (
        <IngredientModal dishId={showIngredients} onClose={() => setShowIngredients(null)} />
      )}
    </div>
  );
}