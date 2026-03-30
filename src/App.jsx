/**
 * APP.JSX
 * 
 * Main React Application Component
 * This is the "glue" that brings all pieces together
 * 
 * WHAT IT DOES:
 * 1. Imports all components
 * 2. Manages overall app state
 * 3. Coordinates between components
 * 4. Handles user interactions
 */

import React, { useState } from 'react';
import { useDailyNutrition } from './hooks/useDailyNutrition';
import DailyDashboard from './components/DailyDashboard';
import FoodSearch from './components/FoodSearch';
import AddFoodForm from './components/AddFoodForm';
import FoodList from './components/FoodList';
import './App.css';

/**
 * Main App Component
 */
function App() {
  // Get the daily nutrition hook (manages all nutrition data)
  const {
    foodsToday,
    dailyTotal,
    addFood,
    removeFood,
    clearAllFoods,
    today,
  } = useDailyNutrition();

  // State: shows/hides the manual entry form
  const [showManualForm, setShowManualForm] = useState(false);

  /**
   * Called when user searches and selects a food
   * or submits the manual form
   */
  const handleFoodSelected = (food) => {
    addFood(food);
  };

  /**
   * Toggle manual form visibility
   */
  const toggleManualForm = () => {
    setShowManualForm(!showManualForm);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>🍎 Nutrition Tracker</h1>
          <p className="date-display">
            Today: <strong>{today}</strong>
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="content-wrapper">
          {/* Left Column: Dashboard & Summary */}
          <section className="dashboard-section">
            <DailyDashboard dailyTotal={dailyTotal} foods={foodsToday} />
          </section>

          {/* Right Column: Add Foods & List */}
          <section className="input-section">
            {/* Search Foods */}
            <div className="card input-card">
              <FoodSearch onFoodSelected={handleFoodSelected} />
            </div>

            {/* Manual Entry Toggle */}
            <button
              className="toggle-form-btn"
              onClick={toggleManualForm}
            >
              {showManualForm
                ? '✕ Hide Manual Entry'
                : '+ Add Manually'}
            </button>

            {/* Manual Form (conditionally shown) */}
            {showManualForm && (
              <div className="card input-card">
                <AddFoodForm
                  onFoodAdded={() => {
                    handleFoodSelected(...arguments);
                    setShowManualForm(false);
                  }}
                  onCancel={() => setShowManualForm(false)}
                />
              </div>
            )}

            {/* Foods List */}
            <div className="card input-card">
              <FoodList foods={foodsToday} onRemoveFood={removeFood} />

              {foodsToday.length > 0 && (
                <button
                  className="btn-danger"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Are you sure? This will clear all foods for today.'
                      )
                    ) {
                      clearAllFoods();
                    }
                  }}
                >
                  🗑️ Clear All Foods
                </button>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          💡 <strong>Tips:</strong> Track your food daily to understand your
          eating patterns. Recommended values are based on a 2000 calorie diet.
          Adjust based on your personal needs.
        </p>
        <p style={{ marginTop: '10px', fontSize: '0.9em', opacity: 0.7 }}>
          Data is stored locally in your browser. No data is sent to servers.
        </p>
      </footer>
    </div>
  );
}

export default App;
