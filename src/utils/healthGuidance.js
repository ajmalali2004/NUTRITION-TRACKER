/**
 * HEALTH_GUIDANCE.JS
 * 
 * This file contains the LOGIC to give feedback to the user:
 * - Compare their nutrition intake vs recommended guidelines
 * - Suggest if they need more/less of something
 * - Return status and colors for UI
 * 
 * WHY SEPARATE: This keeps diet logic separate from UI,
 * making it reusable across different screens/formats
 */

import { RECOMMENDED_DAILY_INTAKE, STATUS_COLORS, THRESHOLD } from './constants';

/**
 * Calculates the percentage of recommended intake achieved
 * 
 * @param {number} actual - Actual amount consumed
 * @param {number} recommended - Recommended amount
 * @returns {number} Percentage (e.g., 75 means 75%)
 */
const calculatePercentage = (actual, recommended) => {
  return recommended > 0 ? (actual / recommended * 100).toFixed(1) : 0;
};

/**
 * Determines the health status and color based on intake percentage
 * 
 * @param {number} percentage - Percentage of recommended intake
 * @returns {object} {status: string, color: string, message: string}
 */
const getStatusFromPercentage = (percentage) => {
  const p = parseFloat(percentage);
  
  // Status decisions based on percentage ranges
  if (p < 60) {
    return {
      status: 'Too Low',
      color: STATUS_COLORS.alert,
      message: '⚠️ Significantly below recommended',
    };
  } else if (p < 80) {
    return {
      status: 'Low',
      color: STATUS_COLORS.warning,
      message: '↑ A bit low, try adding more',
    };
  } else if (p <= 110) {
    return {
      status: 'Perfect',
      color: STATUS_COLORS.good,
      message: '✓ Right on target!',
    };
  } else if (p <= 150) {
    return {
      status: 'High',
      color: STATUS_COLORS.warning,
      message: '↓ A bit high, ok but watch intake',
    };
  } else {
    return {
      status: 'Too High',
      color: STATUS_COLORS.alert,
      message: '⚠️ Way too high, reduce intake',
    };
  }
};

/**
 * Analyzes a complete daily nutrition intake
 * Returns feedback for each nutrient
 * 
 * @param {object} dailyIntake - {calories, protein, carbs, fat, fiber}
 * @returns {object} Detailed analysis with feedback for each nutrient
 */
export const analyzeDailyNutrition = (dailyIntake) => {
  const analysis = {};

  // Analyze each macro/micronutrient
  Object.keys(RECOMMENDED_DAILY_INTAKE).forEach((nutrient) => {
    const actual = dailyIntake[nutrient] || 0;
    const recommended = RECOMMENDED_DAILY_INTAKE[nutrient];
    const percentage = calculatePercentage(actual, recommended);
    const statusData = getStatusFromPercentage(percentage);

    analysis[nutrient] = {
      actual: parseFloat(actual.toFixed(1)),
      recommended,
      percentage: parseFloat(percentage),
      ...statusData,
    };
  });

  return analysis;
};

/**
 * Returns a simple summary message for the day
 * Useful for showing as a quick summary card
 * 
 * @param {object} analysis - Result from analyzeDailyNutrition()
 * @returns {string} A friendly message about the day
 */
export const getDailySummaryMessage = (analysis) => {
  const perfect = Object.values(analysis).filter(
    (item) => item.status === 'Perfect'
  ).length;
  const total = Object.keys(analysis).length;

  if (perfect === total) {
    return '🎉 Excellent day! All nutrients are perfect!';
  } else if (perfect >= total - 1) {
    return '✓ Great day! Almost everything is on track!';
  } else if (perfect >= total / 2) {
    return '→ Good day! More than half your nutrients are on track';
  } else {
    return '← Keep working! Try to improve tomorrow';
  }
};

/**
 * Returns specific suggestions for improving nutrition
 * 
 * @param {object} analysis - Result from analyzeDailyNutrition()
 * @returns {array} Array of suggestion strings
 */
export const getNutritionSuggestions = (analysis) => {
  const suggestions = [];

  // Check each nutrient and add suggestions if needed
  if (analysis.protein.percentage < 80) {
    suggestions.push('🥚 Add more protein: chicken, eggs, beans, yogurt');
  }
  if (analysis.fiber.percentage < 80) {
    suggestions.push('🥬 Add more fiber: veggies, fruits, whole grains');
  }
  if (analysis.calories.percentage < 80) {
    suggestions.push('🍎 Eat a bit more to reach your calorie goal');
  }
  if (analysis.calories.percentage > 120) {
    suggestions.push('⚠️ You\'ve exceeded your calorie goal for today');
  }
  if (analysis.fat.percentage > 120) {
    suggestions.push('🍕 Try to reduce fatty foods');
  }

  return suggestions.length > 0
    ? suggestions
    : ['✓ Your nutrition looks great!'];
};
