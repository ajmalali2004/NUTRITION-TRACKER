/**
 * ADD_FOOD_FORM.JSX
 * 
 * React COMPONENT for manually adding food
 * 
 * WHAT IT DOES:
 * - User manually enters food name and nutrition data
 * - Has fields for name, calories, protein, carbs, fat, fiber
 * - Validates inputs
 * - Submits to parent
 */

import React, { useState } from 'react';
import './AddFoodForm.css';

/**
 * AddFoodForm Component
 * 
 * @param {function} onFoodAdded - Callback when form is submitted
 *                                Receives the food object
 * @param {function} onCancel - Callback when user clicks cancel
 */
const AddFoodForm = ({ onFoodAdded, onCancel }) => {
  // Initial state for form fields
  const initialFormState = {
    name: '',
    servingSize: 100,
    servingUnit: 'g',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    fiber: '',
  };

  // State for the form
  const [formData, setFormData] = useState(initialFormState);

  // State for validation errors
  const [errors, setErrors] = useState({});

  /**
   * Called when any input field changes
   * Updates the form state
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  /**
   * Validates the entire form
   * Returns true if valid, false if errors exist
   */
  const validateForm = () => {
    const newErrors = {};

    // Food name is required
    if (!formData.name.trim()) {
      newErrors.name = 'Food name is required';
    }

    // At least one nutrition value is required
    const hasNutrition =
      formData.calories ||
      formData.protein ||
      formData.carbs ||
      formData.fat ||
      formData.fiber;

    if (!hasNutrition) {
      newErrors.nutrition = 'Enter at least one nutrition value';
    }

    // Validate numeric fields
    ['calories', 'protein', 'carbs', 'fat', 'fiber'].forEach((field) => {
      if (formData[field] && isNaN(parseFloat(formData[field]))) {
        newErrors[field] = 'Must be a number';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Called when user clicks Submit
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Create food object with nutrition data
    const newFood = {
      id: `manual-${Date.now()}`,
      name: formData.name,
      servingSize: parseInt(formData.servingSize) || 100,
      servingUnit: formData.servingUnit,
      source: 'Manual Entry',
      nutrition: {
        calories: formData.calories ? parseFloat(formData.calories) : 0,
        protein: formData.protein ? parseFloat(formData.protein) : 0,
        carbs: formData.carbs ? parseFloat(formData.carbs) : 0,
        fat: formData.fat ? parseFloat(formData.fat) : 0,
        fiber: formData.fiber ? parseFloat(formData.fiber) : 0,
      },
    };

    // Call parent callback
    onFoodAdded(newFood);

    // Reset form
    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <div className="add-food-form">
      <h3>Or Add Food Manually</h3>

      <form onSubmit={handleSubmit}>
        {/* Food Name */}
        <div className="form-group">
          <label htmlFor="name">Food Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., Apple, Grilled Chicken"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/* Serving Size */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="servingSize">Serving Size</label>
            <input
              type="number"
              id="servingSize"
              name="servingSize"
              value={formData.servingSize}
              onChange={handleInputChange}
              placeholder="100"
            />
          </div>
          <div className="form-group">
            <label htmlFor="servingUnit">Unit</label>
            <select
              id="servingUnit"
              name="servingUnit"
              value={formData.servingUnit}
              onChange={handleInputChange}
            >
              <option value="g">grams (g)</option>
              <option value="ml">milliliters (ml)</option>
              <option value="oz">ounces (oz)</option>
              <option value="cup">cups</option>
              <option value="piece">piece</option>
            </select>
          </div>
        </div>

        {/* Nutrition Values */}
        <h4>Nutrition Information</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="calories">Calories (kcal)</label>
            <input
              type="number"
              id="calories"
              name="calories"
              value={formData.calories}
              onChange={handleInputChange}
              placeholder="0"
              step="0.1"
            />
            {errors.calories && (
              <span className="error">{errors.calories}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="protein">Protein (g)</label>
            <input
              type="number"
              id="protein"
              name="protein"
              value={formData.protein}
              onChange={handleInputChange}
              placeholder="0"
              step="0.1"
            />
            {errors.protein && <span className="error">{errors.protein}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="carbs">Carbs (g)</label>
            <input
              type="number"
              id="carbs"
              name="carbs"
              value={formData.carbs}
              onChange={handleInputChange}
              placeholder="0"
              step="0.1"
            />
            {errors.carbs && <span className="error">{errors.carbs}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="fat">Fat (g)</label>
            <input
              type="number"
              id="fat"
              name="fat"
              value={formData.fat}
              onChange={handleInputChange}
              placeholder="0"
              step="0.1"
            />
            {errors.fat && <span className="error">{errors.fat}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="fiber">Fiber (g)</label>
          <input
            type="number"
            id="fiber"
            name="fiber"
            value={formData.fiber}
            onChange={handleInputChange}
            placeholder="0"
            step="0.1"
          />
          {errors.fiber && <span className="error">{errors.fiber}</span>}
        </div>

        {errors.nutrition && (
          <div className="error-message">{errors.nutrition}</div>
        )}

        {/* Buttons */}
        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            ✓ Add Food
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
          >
            ✕ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFoodForm;
