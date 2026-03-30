/**
 * FOOD_SEARCH.JSX
 * 
 * React COMPONENT for searching foods
 * 
 * WHAT IT DOES:
 * - User types food name (e.g., "apple")
 * - Searches database as they type
 * - Shows search results
 * - User clicks to select a food
 * 
 * WHY: Separates search UI from other features
 */

import React, { useState } from 'react';
import {
  searchFoodSmart,
} from '../services/nutritionApi';
import './FoodSearch.css';

/**
 * FoodSearch Component
 * 
 * @param {function} onFoodSelected - Callback when user selects a food
 *                                   Receives the food object
 */
const FoodSearch = ({ onFoodSelected }) => {
  // State for search input
  const [searchQuery, setSearchQuery] = useState('');

  // State for search results
  const [searchResults, setSearchResults] = useState([]);

  // State for loading indicator (while API is fetching)
  const [isLoading, setIsLoading] = useState(false);

  // State for error messages
  const [error, setError] = useState('');

  /**
   * Called every time user types in the search box
   * Searches the API (with debouncing would be better in production)
   */
  const handleSearch = async (query) => {
    setSearchQuery(query);
    setError('');

    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }

    try {
      setIsLoading(true);
      const results = await searchFoodSmart(query);
      setSearchResults(results);
    } catch (err) {
      setError('Failed to search foods. Try local foods instead.');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Called when user clicks on a food result
   * Clear search and call parent callback
   */
  const handleSelectFood = (food) => {
    onFoodSelected(food);
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <div className="food-search">
      <h3>Search Food</h3>

      {/* Search Input */}
      <input
        type="text"
        className="search-input"
        placeholder="Type food name (e.g., apple, chicken)..."
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        autoFocus
      />

      {/* Loading Indicator */}
      {isLoading && <div className="loading">🔍 Searching...</div>}

      {/* Error Message */}
      {error && <div className="error-message">❌ {error}</div>}

      {/* Search Results List */}
      {searchResults.length > 0 && (
        <div className="search-results">
          <p className="results-label">
            Found {searchResults.length} results:
          </p>
          {searchResults.map((food) => (
            <div
              key={food.id}
              className="food-item-result"
              onClick={() => handleSelectFood(food)}
            >
              <div className="food-name">{food.name}</div>
              <div className="food-details">
                <span className="serving">
                  {food.servingSize}
                  {food.servingUnit}
                </span>
                <span className="calories">
                  {food.nutrition.calories} cal
                </span>
              </div>
              <div className="food-macros">
                <span>P: {food.nutrition.protein}g</span>
                <span>C: {food.nutrition.carbs}g</span>
                <span>F: {food.nutrition.fat}g</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results Message */}
      {searchQuery &&
        !isLoading &&
        searchResults.length === 0 &&
        !error && (
          <div className="no-results">
            No foods found. Try a different search or use manual entry.
          </div>
        )}
    </div>
  );
};

export default FoodSearch;
