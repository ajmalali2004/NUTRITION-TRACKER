/**
 * FOOD_LIST.JSX
 * 
 * React COMPONENT for displaying foods added today
 * 
 * WHAT IT DOES:
 * - Shows list of all foods added today
 * - Shows nutrition breakdown for each
 * - Allow removing individual foods
 * - Shows total if there are foods
 */

import React from 'react';
import './FoodList.css';

/**
 * FoodList Component
 * 
 * @param {array} foods - Array of food objects added today
 * @param {function} onRemoveFood - Callback when user wants to remove a food
 *                                 Receives the food ID
 */
const FoodList = ({ foods = [], onRemoveFood }) => {
  if (foods.length === 0) {
    return (
      <div className="food-list">
        <h3>Today's Foods</h3>
        <div className="empty-state">
          📭 No foods added yet. Search or add one to get started!
        </div>
      </div>
    );
  }

  return (
    <div className="food-list">
      <h3>Today's Foods ({foods.length})</h3>

      <div className="foods-container">
        {foods.map((food) => (
          <div key={food.id} className="food-card">
            {/* Food Header */}
            <div className="food-card-header">
              <div>
                <h4 className="food-name">{food.name}</h4>
                <p className="food-serving">
                  {food.servingSize}
                  {food.servingUnit} • {food.source}
                </p>
              </div>
              <button
                className="btn-remove"
                onClick={() => onRemoveFood(food.id)}
                title="Remove this food"
              >
                ✕
              </button>
            </div>

            {/* Nutrition Breakdown */}
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span className="label">Calories</span>
                <span className="value">{food.nutrition.calories}</span>
                <span className="unit">kcal</span>
              </div>
              <div className="nutrition-item">
                <span className="label">Protein</span>
                <span className="value">{food.nutrition.protein}</span>
                <span className="unit">g</span>
              </div>
              <div className="nutrition-item">
                <span className="label">Carbs</span>
                <span className="value">{food.nutrition.carbs}</span>
                <span className="unit">g</span>
              </div>
              <div className="nutrition-item">
                <span className="label">Fat</span>
                <span className="value">{food.nutrition.fat}</span>
                <span className="unit">g</span>
              </div>
              <div className="nutrition-item">
                <span className="label">Fiber</span>
                <span className="value">{food.nutrition.fiber}</span>
                <span className="unit">g</span>
              </div>
            </div>

            {/* Time Added */}
            {food.addedAt && (
              <div className="food-time">⏰ Added {food.addedAt}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodList;
