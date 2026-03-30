/**
 * DAILY_DASHBOARD.JSX
 * 
 * React COMPONENT for the main dashboard
 * Shows:
 * - Total nutrition for the day
 * - Status (good, warning, alert)
 * - Daily summary message
 * - Suggestions for improvement
 */

import React, { useMemo } from 'react';
import {
  analyzeDailyNutrition,
  getDailySummaryMessage,
  getNutritionSuggestions,
} from '../utils/healthGuidance';
import { calculateMacroRatios } from '../services/calculationEngine';
import { RECOMMENDED_DAILY_INTAKE } from '../utils/constants';
import './DailyDashboard.css';

/**
 * DailyDashboard Component
 * 
 * @param {object} dailyTotal - {calories, protein, carbs, fat, fiber}
 * @param {array} foods - Foods added today (for motivation display)
 */
const DailyDashboard = ({ dailyTotal = {}, foods = [] }) => {
  // Analyze the daily nutrition (this will give us status for each nutrient)
  const analysis = useMemo(
    () => analyzeDailyNutrition(dailyTotal),
    [dailyTotal]
  );

  // Calculate macro ratios (for pie chart purposes)
  const macroRatios = useMemo(
    () =>
      calculateMacroRatios(
        dailyTotal.protein || 0,
        dailyTotal.carbs || 0,
        dailyTotal.fat || 0
      ),
    [dailyTotal]
  );

  // Get daily summary message
  const summaryMessage = useMemo(() => getDailySummaryMessage(analysis), [analysis]);

  // Get suggestions
  const suggestions = useMemo(() => getNutritionSuggestions(analysis), [analysis]);

  return (
    <div className="daily-dashboard">
      <h2>📊 Today's Summary</h2>

      {/* Summary Message & Mood */}
      <div className="summary-card">
        <p className="summary-message">{summaryMessage}</p>
        <p className="foods-count">
          {foods.length === 0
            ? '👀 Start by adding a food item'
            : `✓ You\'ve logged ${foods.length} food${foods.length !== 1 ? 's' : ''} today`}
        </p>
      </div>

      {/* Total Calories (Big Display) */}
      <div className="calories-display">
        <div className="calories-content">
          <p className="label">Total Calories</p>
          <div className="calories-number">{dailyTotal.calories}</div>
          <p className="calories-goal">
            / {RECOMMENDED_DAILY_INTAKE.calories} kcal goal
          </p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(
                  (dailyTotal.calories /
                    RECOMMENDED_DAILY_INTAKE.calories) *
                    100,
                  100
                )}%`,
                backgroundColor: analysis.calories.color,
              }}
            />
          </div>
          <p className="status-text">{analysis.calories.message}</p>
        </div>
      </div>

      {/* Macro Nutrients Grid */}
      <div className="macros-section">
        <h3>Macronutrients</h3>

        <div className="macros-grid">
          {/* Protein */}
          <div className="macro-card">
            <div className="macro-header">
              <span className="macro-name">Protein</span>
              <span className="macro-percentage">{macroRatios.proteinPercent}%</span>
            </div>
            <div
              className="macro-value"
              style={{ color: analysis.protein.color }}
            >
              {dailyTotal.protein}
              <span className="macro-unit">g</span>
            </div>
            <div className="macro-goal">
              Goal: {RECOMMENDED_DAILY_INTAKE.protein}g
            </div>
            <div className="macro-status">{analysis.protein.status}</div>
          </div>

          {/* Carbs */}
          <div className="macro-card">
            <div className="macro-header">
              <span className="macro-name">Carbs</span>
              <span className="macro-percentage">{macroRatios.carbsPercent}%</span>
            </div>
            <div
              className="macro-value"
              style={{ color: analysis.carbs.color }}
            >
              {dailyTotal.carbs}
              <span className="macro-unit">g</span>
            </div>
            <div className="macro-goal">
              Goal: {RECOMMENDED_DAILY_INTAKE.carbs}g
            </div>
            <div className="macro-status">{analysis.carbs.status}</div>
          </div>

          {/* Fat */}
          <div className="macro-card">
            <div className="macro-header">
              <span className="macro-name">Fat</span>
              <span className="macro-percentage">{macroRatios.fatPercent}%</span>
            </div>
            <div
              className="macro-value"
              style={{ color: analysis.fat.color }}
            >
              {dailyTotal.fat}
              <span className="macro-unit">g</span>
            </div>
            <div className="macro-goal">
              Goal: {RECOMMENDED_DAILY_INTAKE.fat}g
            </div>
            <div className="macro-status">{analysis.fat.status}</div>
          </div>

          {/* Fiber */}
          <div className="macro-card">
            <div className="macro-header">
              <span className="macro-name">Fiber</span>
            </div>
            <div
              className="macro-value"
              style={{ color: analysis.fiber.color }}
            >
              {dailyTotal.fiber}
              <span className="macro-unit">g</span>
            </div>
            <div className="macro-goal">
              Goal: {RECOMMENDED_DAILY_INTAKE.fiber}g
            </div>
            <div className="macro-status">{analysis.fiber.status}</div>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="suggestions-section">
        <h3>💡 Tips for Improvement</h3>
        <ul className="suggestions-list">
          {suggestions.map((suggestion, index) => (
            <li key={index}>{suggestion}</li>
          ))}
        </ul>
      </div>

      {/* Legend */}
      <div className="legend">
        <p>
          <strong>How to read:</strong> Each nutrient shows how much you've
          consumed vs. the recommended daily amount. Green = on target, Orange
          = slightly off, Red = significantly off.
        </p>
      </div>
    </div>
  );
};

export default DailyDashboard;
