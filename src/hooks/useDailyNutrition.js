/**
 * USE_DAILY_NUTRITION.JS
 * 
 * This is a React HOOK - a function that manages state
 * Think of it as a container for all daily nutrition logic
 * 
 * WHY: Keeps component files clean by moving logic to a central place
 * allows reuse and testing
 */

import { useState, useEffect, useCallback } from 'react';
import { calculateTotalNutrition } from '../services/calculationEngine';
import { format } from 'date-fns';

/**
 * Custom hook that manages daily nutrition tracking
 * 
 * WHAT IT DOES:
 * 1. Manages the list of foods added today
 * 2. Auto-calculates totals
 * 3. Saves/loads from localStorage (browser storage)
 * 4. Handles adding/removing foods
 */
export const useDailyNutrition = () => {
  // Get today's date in YYYY-MM-DD format
  const today = format(new Date(), 'yyyy-MM-dd');

  // State: list of foods added today
  const [foodsToday, setFoodsToday] = useState([]);

  // State: total nutrition for today
  const [dailyTotal, setDailyTotal] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
  });

  /**
   * Load today's foods from browser storage (localStorage)
   * localStorage is like a small database built into the browser
   */
  const loadFoodsFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(`foods-${today}`);
      const foods = stored ? JSON.parse(stored) : [];
      setFoodsToday(foods);
    } catch (error) {
      console.error('Error loading foods:', error);
      setFoodsToday([]);
    }
  }, [today]);

  // Load foods from localStorage when component first mounts
  useEffect(() => {
    loadFoodsFromStorage();
  }, [today, loadFoodsFromStorage]); // Re-load if date changes (next day)

  // Recalculate totals whenever foodsToday changes
  useEffect(() => {
    const newTotal = calculateTotalNutrition(foodsToday);
    setDailyTotal(newTotal);
  }, [foodsToday]);

  /**
   * Save foods to localStorage
   */
  const saveFoodsToStorage = (foods) => {
    try {
      localStorage.setItem(`foods-${today}`, JSON.stringify(foods));
    } catch (error) {
      console.error('Error saving foods:', error);
    }
  };

  /**
   * Add a new food to today's list
   * @param {object} food - Food object with nutrition data
   */
  const addFood = (food) => {
    if (!food || !food.nutrition) {
      console.error('Invalid food object');
      return;
    }

    // Add unique ID and timestamp to track when it was added
    const foodWithMeta = {
      ...food,
      id: `${food.id}-${Date.now()}`, // Unique ID per addition
      addedAt: new Date().toLocaleTimeString(),
      dateAdded: today,
    };

    const updatedFoods = [...foodsToday, foodWithMeta];
    setFoodsToday(updatedFoods);
    saveFoodsToStorage(updatedFoods);
  };

  /**
   * Remove a food by its ID
   * @param {string} foodId - ID of the food to remove
   */
  const removeFood = (foodId) => {
    const updatedFoods = foodsToday.filter((food) => food.id !== foodId);
    setFoodsToday(updatedFoods);
    saveFoodsToStorage(updatedFoods);
  };

  /**
   * Remove all foods (reset for the day)
   */
  const clearAllFoods = () => {
    setFoodsToday([]);
    localStorage.removeItem(`foods-${today}`);
  };

  // Return everything the components need
  return {
    foodsToday,
    dailyTotal,
    addFood,
    removeFood,
    clearAllFoods,
    today,
  };
};
