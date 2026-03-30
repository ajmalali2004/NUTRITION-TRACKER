/**
 * CALCULATION_ENGINE.JS
 * 
 * This file handles all MATH operations:
 * - Summing up nutrition from multiple foods
 * - Calculating totals for the day
 * 
 * WHY SEPARATE: Makes it easy to test math functions
 * and reuse them in different parts of the app
 */

/**
 * Takes an array of food items and calculates total nutrition
 * 
 * @param {array} foodItems - Array of {calories, protein, carbs, fat, fiber, vitamins}
 * @returns {object} Sum of all nutrition {calories, protein, carbs, fat, fiber}
 */
export const calculateTotalNutrition = (foodItems = []) => {
  // Start with zero values
  const totals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
  };

  // Loop through each food and add its nutrition to the total
  foodItems.forEach((item) => {
    if (item && typeof item === 'object') {
      totals.calories += item.calories || 0;
      totals.protein += item.protein || 0;
      totals.carbs += item.carbs || 0;
      totals.fat += item.fat || 0;
      totals.fiber += item.fiber || 0;
    }
  });

  // Round to 1 decimal place for cleaner display
  Object.keys(totals).forEach((key) => {
    totals[key] = Math.round(totals[key] * 10) / 10;
  });

  return totals;
};

/**
 * Calculate macro ratios (percentage of calories from each macronutrient)
 * Useful for showing pie charts or nutritional balance
 * 
 * @param {number} protein - Grams of protein
 * @param {number} carbs - Grams of carbs
 * @param {number} fat - Grams of fat
 * @returns {object} {proteinPercent, carbsPercent, fatPercent}
 */
export const calculateMacroRatios = (protein, carbs, fat) => {
  // Each gram of macro has different calories:
  // Protein: 4 cal/g, Carbs: 4 cal/g, Fat: 9 cal/g
  const proteinCals = protein * 4;
  const carbsCals = carbs * 4;
  const fatCals = fat * 9;
  const totalCals = proteinCals + carbsCals + fatCals;

  if (totalCals === 0) {
    return { proteinPercent: 0, carbsPercent: 0, fatPercent: 0 };
  }

  return {
    proteinPercent: Math.round((proteinCals / totalCals) * 100),
    carbsPercent: Math.round((carbsCals / totalCals) * 100),
    fatPercent: Math.round((fatCals / totalCals) * 100),
  };
};

/**
 * Calculates calories from macronutrients
 * (validation: if user entered nutrition manually)
 * 
 * @param {number} protein - Grams
 * @param {number} carbs - Grams
 * @param {number} fat - Grams
 * @returns {number} Calculated calories
 */
export const calculateCaloriesFromMacros = (protein, carbs, fat) => {
  return Math.round((protein * 4 + carbs * 4 + fat * 9) * 10) / 10;
};

/**
 * Get all foods added today
 * (In final implementation, this would query Firebase)
 * For now, it's a helper to filter foods by date in local storage
 * 
 * @param {array} allFoods - All food items ever added
 * @param {string} date - Date string (YYYY-MM-DD format)
 * @returns {array} Foods added on that date
 */
export const getFoodsForDate = (allFoods = [], date) => {
  if (!date) return [];
  return allFoods.filter((food) => food.dateAdded === date);
};
