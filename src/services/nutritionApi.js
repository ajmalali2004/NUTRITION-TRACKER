/**
 * NUTRITION_API.JS
 * 
 * This file handles all API calls to fetch food nutrition data
 * Currently uses USDA FoodData Central API (free, no authentication needed)
 * 
 * WHY SEPARATE: Makes it easy to swap APIs later or add caching
 * All network calls in one place for easier debugging
 */

import axios from 'axios';

// USDA FoodData Central API endpoint (free API, minimal rate limiting)
const USDA_API_BASE = 'https://fdc.nal.usda.gov/api/foods/search';

// For this demo, we'll use a free USDA key
// In production, get your own key from: https://fdc.nal.usda.gov/api-key-signup.html
const USDA_API_KEY = 'DEMO_KEY'; // Replace with your actual key

/**
 * Searches for food items using the USDA FoodData Central API
 * 
 * @param {string} searchQuery - What to search for (e.g., "apple", "chicken breast")
 * @returns {Promise<array>} Array of food items with nutrition data
 * 
 * STRUCTURE of returned food:
 * {
 *   id: 123456,
 *   name: 'Apple',
 *   servingSize: 100,
 *   servingUnit: 'g',
 *   nutrition: {
 *     calories: 52,
 *     protein: 0.3,
 *     carbs: 13.8,
 *     fat: 0.2,
 *     fiber: 2.4
 *   }
 * }
 */
export const searchFood = async (searchQuery) => {
  try {
    if (!searchQuery || searchQuery.trim() === '') {
      return [];
    }

    // Call USDA API with search query
    const response = await axios.get(USDA_API_BASE, {
      params: {
        query: searchQuery,
        pageSize: 10, // Limit results to top 10
        api_key: USDA_API_KEY,
      },
      timeout: 5000, // 5 second timeout
    });

    // Extract food data from API response
    const foods = response.data.foods || [];

    // Transform USDA data into our app's format
    return foods.map((food) => formatUSDAFood(food));
  } catch (error) {
    console.error('Error searching food:', error.message);
    // Return empty array on error instead of crashing
    return [];
  }
};

/**
 * Transforms USDA food data into our app's format
 * APIs return data in different formats, so we normalize it here
 * 
 * @param {object} ussdaFood - Raw data from USDA API
 * @returns {object} Formatted food object
 */
const formatUSDAFood = (ussdaFood) => {
  // USDA foods have "foodNutrients" array
  // We need to extract specific nutrients by nutrient ID
  const nutrients = ussdaFood.foodNutrients || [];

  // Helper function to find a nutrient value by its USDA ID
  const getNutrientValue = (nutrientId) => {
    const nutrient = nutrients.find((n) => n.nutrient.id === nutrientId);
    return nutrient ? parseFloat(nutrient.value) : 0;
  };

  // USDA Nutrient IDs for the nutrients we need
  // https://fdc.nal.usda.gov/docs
  const food = {
    id: `usda-${ussdaFood.fdcId}`, // Unique ID
    name: ussdaFood.description,
    servingSize: 100, // Default to 100g for comparison
    servingUnit: 'g',
    source: 'USDA',
    dataType: ussdaFood.dataType,
  };

  // Extract nutrition per 100g
  food.nutrition = {
    calories: getNutrientValue(1008), // USDA ID for energy
    protein: getNutrientValue(1003), // USDA ID for protein
    carbs: getNutrientValue(1005), // USDA ID for carbohydrates
    fat: getNutrientValue(1004), // USDA ID for total lipids (fat)
    fiber: getNutrientValue(1079), // USDA ID for fiber
  };

  return food;
};

/**
 * Local food database (hardcoded common foods)
 * This is a fallback when API is slow or offline
 * 
 * In production, you'd want this to be a cached database
 * or query your own backend instead of the API
 */
export const LOCAL_FOOD_DATABASE = [
  {
    id: 'local-apple',
    name: 'Apple (medium, 182g)',
    servingSize: 182,
    servingUnit: 'g (1 medium)',
    source: 'Local Database',
    nutrition: {
      calories: 95,
      protein: 0.5,
      carbs: 25,
      fat: 0.3,
      fiber: 4.4,
    },
  },
  {
    id: 'local-banana',
    name: 'Banana (medium, 118g)',
    servingSize: 118,
    servingUnit: 'g (1 medium)',
    source: 'Local Database',
    nutrition: {
      calories: 105,
      protein: 1.3,
      carbs: 27,
      fat: 0.3,
      fiber: 3.1,
    },
  },
  {
    id: 'local-chicken-breast',
    name: 'Chicken Breast (roasted, 100g)',
    servingSize: 100,
    servingUnit: 'g',
    source: 'Local Database',
    nutrition: {
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
      fiber: 0,
    },
  },
  {
    id: 'local-rice',
    name: 'White Rice (cooked, 158g)',
    servingSize: 158,
    servingUnit: 'g (1 cup)',
    source: 'Local Database',
    nutrition: {
      calories: 206,
      protein: 4.3,
      carbs: 45,
      fat: 0.3,
      fiber: 0.6,
    },
  },
  {
    id: 'local-egg',
    name: 'Egg (large, 50g)',
    servingSize: 50,
    servingUnit: 'g (1 large)',
    source: 'Local Database',
    nutrition: {
      calories: 78,
      protein: 6.3,
      carbs: 0.6,
      fat: 5.3,
      fiber: 0,
    },
  },
  {
    id: 'local-broccoli',
    name: 'Broccoli (cooked, 156g)',
    servingSize: 156,
    servingUnit: 'g (1 cup)',
    source: 'Local Database',
    nutrition: {
      calories: 55,
      protein: 3.7,
      carbs: 11,
      fat: 0.6,
      fiber: 2.4,
    },
  },
  {
    id: 'local-almonds',
    name: 'Almonds (handful, 23g)',
    servingSize: 23,
    servingUnit: 'g (23 nuts)',
    source: 'Local Database',
    nutrition: {
      calories: 161,
      protein: 6,
      carbs: 6,
      fat: 14,
      fiber: 3.5,
    },
  },
  {
    id: 'local-yogurt',
    name: 'Greek Yogurt (plain, 227g)',
    servingSize: 227,
    servingUnit: 'g (8 oz)',
    source: 'Local Database',
    nutrition: {
      calories: 130,
      protein: 23,
      carbs: 9,
      fat: 0,
      fiber: 0,
    },
  },
];

/**
 * Search local food database (instant, always works)
 * Falls back when API is not available
 * 
 * @param {string} searchQuery - What to search for
 * @returns {array} Matching foods from local database
 */
export const searchLocalFoodDatabase = (searchQuery) => {
  if (!searchQuery || searchQuery.trim() === '') {
    return LOCAL_FOOD_DATABASE;
  }

  const query = searchQuery.toLowerCase();
  return LOCAL_FOOD_DATABASE.filter((food) =>
    food.name.toLowerCase().includes(query)
  );
};

/**
 * Smart search: tries API first, falls back to local database
 * 
 * @param {string} searchQuery - Food to search for
 * @returns {Promise<array>} Search results
 */
export const searchFoodSmart = async (searchQuery) => {
  // Try getting from local database first (instant results)
  const localResults = searchLocalFoodDatabase(searchQuery);

  // If we have good local results, return them immediately
  if (localResults.length > 0) {
    return localResults;
  }

  // Otherwise, try the API
  const apiResults = await searchFood(searchQuery);

  // If API returns results, use those; otherwise fall back to local
  return apiResults.length > 0 ? apiResults : localResults;
};
