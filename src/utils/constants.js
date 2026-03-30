/**
 * CONSTANTS.JS
 * 
 * This file contains fixed data that won't change:
 * - Recommended daily nutrition intakes (based on averages)
 * - UI labels and messages
 * 
 * WHY: Keeping data separate makes it easy to update guidelines later
 */

// Recommended Daily Intake for an average adult (2000 calorie diet)
// These are general guidelines - real values depend on age, gender, activity level
export const RECOMMENDED_DAILY_INTAKE = {
  calories: 2000,        // kcal
  protein: 50,           // grams
  carbs: 300,            // grams
  fat: 65,               // grams
  fiber: 25,             // grams
};

// Unit labels for display
export const UNIT_LABELS = {
  calories: 'kcal',
  protein: 'g',
  carbs: 'g',
  fat: 'g',
  fiber: 'g',
};

// Color codes for nutritional status (for UI feedback)
export const STATUS_COLORS = {
  good: '#4CAF50',      // Green - within range
  warning: '#FF9800',   // Orange - slightly over/under
  alert: '#F44336',     // Red - significantly over/under
  neutral: '#2196F3',   // Blue - just informational
};

// Health status thresholds
// Example: if protein intake is 80-90% of recommended = "warning"
export const THRESHOLD = {
  UNDER: 0.8,           // Less than 80% of recommended
  GOOD: 0.9,            // 80-90% of recommended
  EXCELLENT: 1.1,       // 90-110% of recommended (sweet spot)
  OVER: 1.5,            // 110-150% of recommended
  WAY_OVER: 1.5,        // More than 150% of recommended
};
