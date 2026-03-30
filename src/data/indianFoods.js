/**
 * INDIAN_FOODS.JS
 * 
 * Complete dataset of Indian foods with nutrition data
 * Per 100g serving
 */

export const indianFoodsDatabase = [
  // GRAINS & CEREALS
  { id: 1, name: 'Rice (White, Cooked)', category: 'Grains', nutrition: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 } },
  { id: 2, name: 'Rice (Brown, Cooked)', category: 'Grains', nutrition: { calories: 111, protein: 2.6, carbs: 23, fat: 0.9, fiber: 1.8 } },
  { id: 3, name: 'Basmati Rice (Cooked)', category: 'Grains', nutrition: { calories: 127, protein: 2.8, carbs: 27.7, fat: 0.3, fiber: 0.4 } },
  { id: 4, name: 'Wheat Flour (Atta)', category: 'Grains', nutrition: { calories: 364, protein: 13.7, carbs: 72.6, fat: 2.7, fiber: 11 } },
  { id: 5, name: 'Roti/Chapati (1 piece)', category: 'Grains', nutrition: { calories: 120, protein: 3.7, carbs: 22, fat: 1.8, fiber: 3.7 } },
  { id: 6, name: 'Paratha (1 piece)', category: 'Grains', nutrition: { calories: 240, protein: 5, carbs: 28, fat: 12, fiber: 3 } },
  { id: 7, name: 'Naan (1 piece)', category: 'Grains', nutrition: { calories: 270, protein: 7, carbs: 48, fat: 4.3, fiber: 2 } },
  { id: 8, name: 'Dal Rice (Khichdi)', category: 'Grains', nutrition: { calories: 150, protein: 6, carbs: 28, fat: 1.5, fiber: 2.5 } },
  { id: 9, name: 'Oats (Dry)', category: 'Grains', nutrition: { calories: 389, protein: 16.9, carbs: 66.3, fat: 6.9, fiber: 10.6 } },
  { id: 10, name: 'Cornflakes', category: 'Grains', nutrition: { calories: 379, protein: 8, carbs: 84, fat: 2.4, fiber: 3 } },

  // PULSES & LEGUMES
  { id: 11, name: 'Chana Dal (Cooked)', category: 'Pulses', nutrition: { calories: 120, protein: 8, carbs: 20, fat: 1, fiber: 6 } },
  { id: 12, name: 'Moong Dal (Cooked)', category: 'Pulses', nutrition: { calories: 94, protein: 7.1, carbs: 16, fat: 0.4, fiber: 2.4 } },
  { id: 13, name: 'Masoor Dal (Cooked)', category: 'Pulses', nutrition: { calories: 116, protein: 9, carbs: 19.6, fat: 0.4, fiber: 7.8 } },
  { id: 14, name: 'Urad Dal (Cooked)', category: 'Pulses', nutrition: { calories: 106, protein: 7.6, carbs: 19.2, fat: 0.4, fiber: 8.4 } },
  { id: 15, name: 'Chickpeas (Chana - Cooked)', category: 'Pulses', nutrition: { calories: 134, protein: 8.9, carbs: 22.5, fat: 2.6, fiber: 6 } },
  { id: 16, name: 'Kidney Beans (Rajma)', category: 'Pulses', nutrition: { calories: 127, protein: 8.7, carbs: 23, fat: 0.5, fiber: 6.4 } },
  { id: 17, name: 'Black Beans', category: 'Pulses', nutrition: { calories: 132, protein: 8.9, carbs: 24, fat: 0.5, fiber: 8.7 } },
  { id: 18, name: 'Lentils (Dry)', category: 'Pulses', nutrition: { calories: 353, protein: 25, carbs: 60, fat: 1.5, fiber: 11 } },
  { id: 19, name: 'Peas (Green, Cooked)', category: 'Pulses', nutrition: { calories: 85, protein: 5.4, carbs: 16, fat: 0.4, fiber: 5.7 } },
  { id: 20, name: 'Sprouts (Moong)', category: 'Pulses', nutrition: { calories: 30, protein: 3, carbs: 6, fat: 0.2, fiber: 2 } },

  // VEGETABLES
  { id: 21, name: 'Tomato', category: 'Vegetables', nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 } },
  { id: 22, name: 'Onion', category: 'Vegetables', nutrition: { calories: 40, protein: 1.1, carbs: 9, fat: 0.1, fiber: 1.7 } },
  { id: 23, name: 'Potato', category: 'Vegetables', nutrition: { calories: 77, protein: 2, carbs: 17.5, fat: 0.1, fiber: 2.1 } },
  { id: 24, name: 'Sweet Potato', category: 'Vegetables', nutrition: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 } },
  { id: 25, name: 'Carrot', category: 'Vegetables', nutrition: { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8 } },
  { id: 26, name: 'Cabbage', category: 'Vegetables', nutrition: { calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1, fiber: 2.3 } },
  { id: 27, name: 'Spinach (Palak)', category: 'Vegetables', nutrition: { calories: 23, protein: 2.7, carbs: 3.6, fat: 0.4, fiber: 2.2 } },
  { id: 28, name: 'Broccoli', category: 'Vegetables', nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6 } },
  { id: 29, name: 'Cauliflower', category: 'Vegetables', nutrition: { calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2.4 } },
  { id: 30, name: 'Green Beans', category: 'Vegetables', nutrition: { calories: 31, protein: 1.8, carbs: 7, fat: 0.2, fiber: 2.7 } },
  { id: 31, name: 'Pumpkin', category: 'Vegetables', nutrition: { calories: 26, protein: 1, carbs: 6.5, fat: 0.1, fiber: 0.5 } },
  { id: 32, name: 'Cucumber', category: 'Vegetables', nutrition: { calories: 16, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5 } },
  { id: 33, name: 'Bottle Gourd (Lauki)', category: 'Vegetables', nutrition: { calories: 19, protein: 0.6, carbs: 3.4, fat: 0.2, fiber: 0.8 } },
  { id: 34, name: 'Bitter Melon (Karela)', category: 'Vegetables', nutrition: { calories: 34, protein: 1.6, carbs: 7, fat: 0.2, fiber: 2.6 } },
  { id: 35, name: 'Okra (Bhindi)', category: 'Vegetables', nutrition: { calories: 33, protein: 1.9, carbs: 7, fat: 0.2, fiber: 3.3 } },
  { id: 36, name: 'Ridge Gourd', category: 'Vegetables', nutrition: { calories: 22, protein: 0.7, carbs: 5, fat: 0.1, fiber: 1 } },
  { id: 37, name: 'Eggplant (Baingan)', category: 'Vegetables', nutrition: { calories: 25, protein: 0.98, carbs: 5.9, fat: 0.2, fiber: 3 } },
  { id: 38, name: 'Bell Pepper', category: 'Vegetables', nutrition: { calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2 } },
  { id: 39, name: 'Mushroom', category: 'Vegetables', nutrition: { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, fiber: 1 } },
  { id: 40, name: 'Corn', category: 'Vegetables', nutrition: { calories: 86, protein: 3.3, carbs: 19, fat: 1.4, fiber: 2.4 } },

  // FRUITS
  { id: 41, name: 'Apple', category: 'Fruits', nutrition: { calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fiber: 2.4 } },
  { id: 42, name: 'Banana', category: 'Fruits', nutrition: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 } },
  { id: 43, name: 'Orange', category: 'Fruits', nutrition: { calories: 47, protein: 0.9, carbs: 12, fat: 0.3, fiber: 2.4 } },
  { id: 44, name: 'Mango', category: 'Fruits', nutrition: { calories: 60, protein: 0.7, carbs: 15, fat: 0.3, fiber: 1.6 } },
  { id: 45, name: 'Guava', category: 'Fruits', nutrition: { calories: 68, protein: 2.6, carbs: 14, fat: 0.9, fiber: 5.4 } },
  { id: 46, name: 'Papaya', category: 'Fruits', nutrition: { calories: 43, protein: 0.5, carbs: 11, fat: 0.3, fiber: 1.7 } },
  { id: 47, name: 'Pineapple', category: 'Fruits', nutrition: { calories: 50, protein: 0.5, carbs: 13, fat: 0.1, fiber: 1.4 } },
  { id: 48, name: 'Watermelon', category: 'Fruits', nutrition: { calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4 } },
  { id: 49, name: 'Pomegranate', category: 'Fruits', nutrition: { calories: 83, protein: 1.7, carbs: 19, fat: 1.2, fiber: 4 } },
  { id: 50, name: 'Lemon', category: 'Fruits', nutrition: { calories: 29, protein: 1.1, carbs: 9, fat: 0.3, fiber: 2.8 } },
  { id: 51, name: 'Coconut', category: 'Fruits', nutrition: { calories: 354, protein: 3.3, carbs: 15, fat: 33.5, fiber: 9 } },
  { id: 52, name: 'Dates', category: 'Fruits', nutrition: { calories: 282, protein: 2.7, carbs: 75, fat: 0.2, fiber: 8 } },
  { id: 53, name: 'Grapes', category: 'Fruits', nutrition: { calories: 67, protein: 0.7, carbs: 17, fat: 0.4, fiber: 0.9 } },
  { id: 54, name: 'Kiwi', category: 'Fruits', nutrition: { calories: 61, protein: 1.1, carbs: 15, fat: 0.5, fiber: 3 } },
  { id: 55, name: 'Strawberry', category: 'Fruits', nutrition: { calories: 32, protein: 0.8, carbs: 7.7, fat: 0.3, fiber: 2 } },

  // PROTEINS - MEAT, FISH, EGGS
  { id: 56, name: 'Chicken (Breast, Cooked)', category: 'Protein', nutrition: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 } },
  { id: 57, name: 'Chicken (Thigh, Cooked)', category: 'Protein', nutrition: { calories: 209, protein: 26, carbs: 0, fat: 11, fiber: 0 } },
  { id: 58, name: 'Chicken (Whole, Cooked)', category: 'Protein', nutrition: { calories: 190, protein: 27, carbs: 0, fat: 9, fiber: 0 } },
  { id: 59, name: 'Mutton/Lamb (Cooked)', category: 'Protein', nutrition: { calories: 294, protein: 25, carbs: 0, fat: 21.8, fiber: 0 } },
  { id: 60, name: 'Fish (Thin, Cooked)', category: 'Protein', nutrition: { calories: 129, protein: 28, carbs: 0, fat: 0.8, fiber: 0 } },
  { id: 61, name: 'Fish (Rohu, Cooked)', category: 'Protein', nutrition: { calories: 116, protein: 20, carbs: 0, fat: 4, fiber: 0 } },
  { id: 62, name: 'Shrimp (Cooked)', category: 'Protein', nutrition: { calories: 99, protein: 24, carbs: 0, fat: 0.3, fiber: 0 } },
  { id: 63, name: 'Egg (Whole, Boiled)', category: 'Protein', nutrition: { calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0 } },
  { id: 64, name: 'Egg (White Only)', category: 'Protein', nutrition: { calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0 } },
  { id: 65, name: 'Paneer (Cottage Cheese)', category: 'Protein', nutrition: { calories: 265, protein: 28, carbs: 3.3, fat: 17, fiber: 0 } },
  { id: 66, name: 'Milk (Cow, Whole)', category: 'Protein', nutrition: { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0 } },
  { id: 67, name: 'Curd/Yogurt', category: 'Protein', nutrition: { calories: 59, protein: 10, carbs: 3.3, fat: 0.4, fiber: 0 } },
  { id: 68, name: 'Ghee (Clarified Butter)', category: 'Protein', nutrition: { calories: 900, protein: 0, carbs: 0, fat: 100, fiber: 0 } },
  { id: 69, name: 'Cheese (Cheddar)', category: 'Protein', nutrition: { calories: 403, protein: 23, carbs: 3.4, fat: 33, fiber: 0 } },
  { id: 70, name: 'Yogurt (Greek)', category: 'Protein', nutrition: { calories: 100, protein: 18, carbs: 7, fat: 0.7, fiber: 0 } },

  // INDIAN SPICES & CONDIMENTS
  { id: 71, name: 'Ginger', category: 'Spices', nutrition: { calories: 80, protein: 1.8, carbs: 18, fat: 0.8, fiber: 2 } },
  { id: 72, name: 'Garlic', category: 'Spices', nutrition: { calories: 149, protein: 6.6, carbs: 33, fat: 0.5, fiber: 2.1 } },
  { id: 73, name: 'Turmeric (Haldi)', category: 'Spices', nutrition: { calories: 354, protein: 9.7, carbs: 65, fat: 3.2, fiber: 21 } },
  { id: 74, name: 'Chili Powder', category: 'Spices', nutrition: { calories: 318, protein: 14, carbs: 56, fat: 13.5, fiber: 25 } },
  { id: 75, name: 'Cumin (Jeera)', category: 'Spices', nutrition: { calories: 375, protein: 17.6, carbs: 43, fat: 22, fiber: 11 } },
  { id: 76, name: 'Coriander (Dhaniya)', category: 'Spices', nutrition: { calories: 23, protein: 2.1, carbs: 3.7, fat: 0.5, fiber: 2.1 } },
  { id: 77, name: 'Salt', category: 'Spices', nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 } },
  { id: 78, name: 'Sugar', category: 'Spices', nutrition: { calories: 387, protein: 0, carbs: 100, fat: 0, fiber: 0 } },
  { id: 79, name: 'Oil (Mustard)', category: 'Spices', nutrition: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 } },
  { id: 80, name: 'Oil (Coconut)', category: 'Spices', nutrition: { calories: 892, protein: 0, carbs: 0, fat: 99, fiber: 0 } },

  // POPULAR INDIAN DISHES
  { id: 81, name: 'Biryani (1 bowl)', category: 'Dishes', nutrition: { calories: 350, protein: 15, carbs: 45, fat: 12, fiber: 2 } },
  { id: 82, name: 'Samosa (1 piece)', category: 'Dishes', nutrition: { calories: 206, protein: 3.5, carbs: 23, fat: 11, fiber: 1.2 } },
  { id: 83, name: 'Dosa (1 piece)', category: 'Dishes', nutrition: { calories: 168, protein: 4, carbs: 25, fat: 6.5, fiber: 2 } },
  { id: 84, name: 'Idli (1 piece)', category: 'Dishes', nutrition: { calories: 39, protein: 1.5, carbs: 7.5, fat: 0.3, fiber: 0 } },
  { id: 85, name: 'Uttapam (1 piece)', category: 'Dishes', nutrition: { calories: 160, protein: 4, carbs: 22, fat: 6, fiber: 1.5 } },
  { id: 86, name: 'Pakora (1 piece)', category: 'Dishes', nutrition: { calories: 175, protein: 3, carbs: 16, fat: 10, fiber: 1 } },
  { id: 87, name: 'Vada (Medu Vada)', category: 'Dishes', nutrition: { calories: 220, protein: 5, carbs: 25, fat: 11, fiber: 2 } },
  { id: 88, name: 'Chhole Bhature', category: 'Dishes', nutrition: { calories: 380, protein: 12, carbs: 52, fat: 14, fiber: 4 } },
  { id: 89, name: 'Rajma Chawal (1 bowl)', category: 'Dishes', nutrition: { calories: 280, protein: 12, carbs: 48, fat: 3, fiber: 5 } },
  { id: 90, name: 'Paneer Tikka (100g)', category: 'Dishes', nutrition: { calories: 180, protein: 22, carbs: 4, fat: 9, fiber: 0 } },
  { id: 91, name: 'Butter Chicken (1 bowl)', category: 'Dishes', nutrition: { calories: 320, protein: 28, carbs: 12, fat: 18, fiber: 1 } },
  { id: 92, name: 'Tandoori Chicken (100g)', category: 'Dishes', nutrition: { calories: 165, protein: 29, carbs: 2, fat: 5, fiber: 0 } },
  { id: 93, name: 'Masala Dosa (1 piece)', category: 'Dishes', nutrition: { calories: 220, protein: 5, carbs: 32, fat: 8, fiber: 2 } },
  { id: 94, name: 'Poha (Chivda)', category: 'Dishes', nutrition: { calories: 150, protein: 3, carbs: 20, fat: 7, fiber: 2 } },
  { id: 95, name: 'Upma (1 bowl)', category: 'Dishes', nutrition: { calories: 180, protein: 4, carbs: 30, fat: 5, fiber: 2 } },
  { id: 96, name: 'Kheer (Rice Pudding, 1 bowl)', category: 'Dishes', nutrition: { calories: 280, protein: 4, carbs: 36, fat: 14, fiber: 0 } },
  { id: 97, name: 'Gulab Jamun (1 piece)', category: 'Dishes', nutrition: { calories: 185, protein: 2, carbs: 22, fat: 10, fiber: 0 } },
  { id: 98, name: 'Jalebi (1 piece)', category: 'Dishes', nutrition: { calories: 150, protein: 1, carbs: 37, fat: 0.5, fiber: 0 } },
  { id: 99, name: 'Barfi (1 piece)', category: 'Dishes', nutrition: { calories: 260, protein: 6, carbs: 40, fat: 8, fiber: 1 } },
  { id: 100, name: 'Raita (1 bowl)', category: 'Dishes', nutrition: { calories: 80, protein: 3, carbs: 8, fat: 4, fiber: 1 } },
];

/**
 * Smart search function that finds foods by name
 * Supports fuzzy matching and partial searches
 */
export const searchIndianFoods = (query) => {
  if (!query || query.trim() === '') return [];

  const lowerQuery = query.toLowerCase().trim();

  // Exact matches first, then partial matches
  const exactMatches = indianFoodsDatabase.filter((food) =>
    food.name.toLowerCase().includes(lowerQuery)
  );

  // Fuzzy search for typos
  const fuzzyMatches = indianFoodsDatabase.filter((food) => {
    const foodName = food.name.toLowerCase();
    const words = foodName.split(' ');
    return words.some(
      (word) =>
        word.startsWith(lowerQuery.substring(0, 3)) || lowerQuery.includes(word.substring(0, 3))
    );
  });

  // Combine and remove duplicates
  const results = [...new Set([...exactMatches, ...fuzzyMatches])];

  return results.slice(0, 20); // Return top 20 results
};
