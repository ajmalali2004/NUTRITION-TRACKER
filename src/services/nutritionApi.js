/**
 * NUTRITION_API.JS
 * 
 * This file handles all API calls to fetch food nutrition data
 * NOW USES: LOCAL Indian Foods Database (100+ foods, instant search, offline)
 * 
 * WHY LOCAL: 
 * - No API calls needed (super fast!)
 * - Works offline
 * - Complete Indian food database
 * - No rate limits or authentication
 */

import { searchIndianFoods, indianFoodsDatabase } from '../data/indianFoods';


/**
 * Smart search function
 * Searches the Indian foods database for matching foods
 * 
 * @param {string} searchQuery - What to search for (e.g., "dal", "rice", "chicken")
 * @returns {Promise<array>} Array of food items with nutrition data
 * 
 * FAST: Instant results (no API calls!)
 * OFFLINE: Works without internet
 * ACCURATE: 100+ verified Indian foods
 */
export const searchFoodSmart = async (searchQuery) => {
  try {
    if (!searchQuery || searchQuery.trim() === '') {
      // Return popular foods if search is empty
      return indianFoodsDatabase.slice(0, 15).map((food) => ({
        id: food.id,
        name: food.name,
        category: food.category,
        servingSize: 100,
        servingUnit: 'g',
        source: 'Indian Foods Database',
        nutrition: food.nutrition,
      }));
    }

    // Search the Indian foods database
    const results = searchIndianFoods(searchQuery);

    // Format results for the app
    return results.map((food) => ({
      id: food.id,
      name: food.name,
      category: food.category,
      servingSize: 100,
      servingUnit: 'g',
      source: 'Indian Foods Database',
      nutrition: food.nutrition,
    }));
  } catch (error) {
    console.error('Error searching food:', error.message);
    return [];
  }
};

/**
 * Get all foods by category
 * Useful for browsing by type (Grains, Vegetables, Protein, etc.)
 */
export const getFoodsByCategory = (category) => {
  return indianFoodsDatabase
    .filter((food) => food.category === category)
    .map((food) => ({
      id: food.id,
      name: food.name,
      category: food.category,
      servingSize: 100,
      servingUnit: 'g',
      source: 'Indian Foods Database',
      nutrition: food.nutrition,
    }));
};

/**
 * Get all available categories
 */
export const getAllCategories = () => {
  const categories = new Set(indianFoodsDatabase.map((food) => food.category));
  return Array.from(categories).sort();
};

/**
 * Get food by ID
 */
export const getFoodById = (id) => {
  const food = indianFoodsDatabase.find((f) => f.id === id);
  if (!food) return null;

  return {
    id: food.id,
    name: food.name,
    category: food.category,
    servingSize: 100,
    servingUnit: 'g',
    source: 'Indian Foods Database',
    nutrition: food.nutrition,
  };
};

/**
 * Export the raw database for advanced use
 */
export const getAllFoods = () => {
  return indianFoodsDatabase.map((food) => ({
    id: food.id,
    name: food.name,
    category: food.category,
    servingSize: 100,
    servingUnit: 'g',
    source: 'Indian Foods Database',
    nutrition: food.nutrition,
  }));
};

