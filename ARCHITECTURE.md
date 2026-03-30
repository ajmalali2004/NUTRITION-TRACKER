# 🏗️ ARCHITECTURE GUIDE

## System Overview

This document explains how the Nutrition Tracker app is organized and how different parts communicate.

---

## 📊 Data Flow Diagram

```
User Interface (Components)
    ↓ ↑
React State (Hooks)
    ↓ ↑
Business Logic (Services & Utils)
    ↓ ↑
Browser Storage (localStorage)
```

### Detailed Flow

```
┌─────────────────────────────────────┐
│        App Component (App.jsx)       │ ← Main container
│  ├─ Imports all components & hooks   │
│  └─ Coordinates between them         │
└────────────────────────────────────────────────────────────────┐
│                                                                 │
├─ DailyDashboard                    ├─ FoodSearch              │
│  ├─ Shows totals                   │  ├─ Text input           │
│  ├─ Calls analyzeDailyNutrition    │  ├─ Calls searchFoodSmart│
│  ├─ Shows suggestions              │  └─ onFoodSelected()     │
│  └─ Displays health status         │                          │
│                                    ├─ AddFoodForm            │
├─ FoodList                          │  ├─ Form inputs          │
│  ├─ Shows each food card           │  ├─ Validates input      │
│  ├─ Shows nutrition per food       │  └─ onFoodAdded()        │
│  └─ Has remove buttons             │                          │
│                                    └─────────────────────────┘
│
└─ useDailyNutrition Hook (src/hooks/useDailyNutrition.js)
   ├─ State: foodsToday[] array
   ├─ State: dailyTotal object
   ├─ Function: addFood(food)
   ├─ Function: removeFood(id)
   ├─ Function: loadFromStorage()
   └─ Function: saveToStorage()
        ↓
        Services & Utils
        ├─ calculationEngine.js
        │  └─ calculateTotalNutrition()
        │
        ├─ nutritionApi.js
        │  ├─ searchFood(query)
        │  ├─ searchFoodSmart(query)
        │  └─ LOCAL_FOOD_DATABASE
        │
        ├─ healthGuidance.js
        │  ├─ analyzeDailyNutrition()
        │  ├─ getDailySummaryMessage()
        │  └─ getNutritionSuggestions()
        │
        └─ constants.js
           └─ RECOMMENDED_DAILY_INTAKE
        ↓
    Browser localStorage
    └─ Key: foods-YYYY-MM-DD
```

---

## 🧩 Component Architecture

### Layer 1: Presentation Layer (Components)

**Purpose:** How the app LOOKS and HOW USERS INTERACT

```
DailyDashboard.jsx
├─ Shows totals
├─ Shows macro breakdown
├─ Shows status indicators
└─ Shows suggestions

FoodSearch.jsx
├─ Search input
├─ Loading state
├─ Results list
└─ Error handling

AddFoodForm.jsx
├─ Form fields
├─ Validation
└─ Form buttons

FoodList.jsx
├─ Food cards
├─ Nutrition display
└─ Remove buttons
```

**Key Insight:** Components are "dumb" - they don't know WHERE data comes from, only that they receive it as **props**.

---

### Layer 2: State Management Layer (Hooks)

**Purpose:** Managing WHERE DATA LIVES and HOW IT CHANGES

```
useDailyNutrition.js
├─ foodsToday (state)
│  └─ Array of food objects
│
├─ dailyTotal (state)
│  └─ Calculated sum
│
├─ addFood(food)
│  └─ Add → Save to localStorage
│
├─ removeFood(id)
│  └─ Remove → Save to localStorage
│
└─ Auto-sync with localStorage
   └─ Load on mount, save on change
```

**Key Insight:** Hooks manage state. When state changes, React re-renders components.

---

### Layer 3: Business Logic Layer (Services)

**Purpose:** CALCULATIONS and DATA FETCHING

```
calculationEngine.js
├─ calculateTotalNutrition()
│  └─ Sum foods → total
│
├─ calculateMacroRatios()
│  └─ Calculate macro percentages
│
└─ calculateCaloriesFromMacros()
   └─ Verify calories math

nutritionApi.js
├─ searchFood() → USDA API
├─ searchLocalFoodDatabase() → Local DB
└─ searchFoodSmart()
   └─ Try local first, then API

healthGuidance.js
├─ analyzeDailyNutrition()
│  └─ Compare to recommended
│
├─ getDailySummaryMessage()
│  └─ Generate feedback
│
└─ getNutritionSuggestions()
   └─ Generate tips
```

**Key Insight:** Services are PURE FUNCTIONS - same input = same output, no side effects.

---

### Layer 4: Utils Layer (Constants & Helpers)

**Purpose:** FIXED DATA and SHARED CONSTANTS

```
constants.js
├─ RECOMMENDED_DAILY_INTAKE
│  └─ {calories: 2000, protein: 50, ...}
│
├─ UNIT_LABELS
│  └─ {calories: 'kcal', protein: 'g', ...}
│
├─ STATUS_COLORS
│  └─ {good: '#4CAF50', warning: '#FF9800', ...}
│
└─ THRESHOLD
   └─ {UNDER: 0.8, GOOD: 0.9, ...}
```

**Key Insight:** Centralized constants = easy to update guidelines later.

---

## 🔄 State Flow Example

### When User Adds an Apple

```
1. User types "apple"
                ↓
2. FoodSearch calls searchFoodSmart("apple")
                ↓
3. nutritionApi.js searches database
                ↓
4. Returns [{name: "Apple", calories: 95, ...}]
                ↓
5. User clicks result
                ↓
6. FoodSearch calls onFoodSelected(apple)
                ↓
7. App component calls addFood(apple)
                ↓
8. useDailyNutrition hook:
   - Adds to foodsToday array
   - Saves to localStorage
   - Triggers useEffect
                ↓
9. calculationEngine recalculates totals
                ↓
10. dailyTotal state updates
                ↓
11. React re-renders all components
                ↓
12. DailyDashboard shows new totals
13. FoodList shows new food card
14. User sees update instantly ✅
```

---

## 📦 Dependency Graph

```
App.jsx (main)
│
├─ DailyDashboard.jsx
│  └─ healthGuidance.js
│  └─ calculationEngine.js
│  └─ constants.js
│
├─ FoodSearch.jsx
│  └─ nutritionApi.js
│
├─ AddFoodForm.jsx
│  (no dependencies)
│
├─ FoodList.jsx
│  (no dependencies)
│
└─ useDailyNutrition hook
   ├─ calculationEngine.js
   └─ localStorage API
```

**Important:** Components don't import from other components directly - they communicate through App.jsx props/callbacks.

---

## 🎯 Design Patterns Used

### 1. Container/Presentation Pattern

```
App (Container)
  ↓
  ├─ FoodSearch (Presentation)
  ├─ AddFoodForm (Presentation)
  ├─ FoodList (Presentation)
  └─ DailyDashboard (Presentation)
```

**Benefit:** Components are simple, App manages complexity.

### 2. Custom Hook Pattern

```
useDailyNutrition
├─ Initializes state
├─ Handles side effects (localStorage)
├─ Provides public API (addFood, removeFood)
└─ Can be reused or tested independently
```

**Benefit:** Encapsulates logic, makes state management testable.

### 3. Service Layer Pattern

```
nutritionApi.js
  ├─ Encapsulates API calls
  ├─ Handles errors internally
  ├─ Returns normalized data
  └─ Easy to swap implementations
```

**Benefit:** Components don't need to know WHERE data comes from.

### 4. Factory Pattern for Data

```
calculateTotalNutrition(foods)
  ← Takes array
  → Returns new object

analyzeDailyNutrition(totals)
  ← Takes object
  → Returns analysis object
```

**Benefit:** Types are clear, data transformation is explicit.

---

## 🔌 Extension Points (How to Add Features)

### Add a Feature: "Meal History"

```
1. Add to constants.js
   MEALS = {breakfast: [], lunch: [], dinner: []}

2. Add to useDailyNutrition hook
   const [meals, setMeals] = useState({...})
   const addFoodToMeal = (meal, food) => {...}

3. Create MealView.jsx component
   Displays meals separately

4. Update App.jsx
   Import MealView

5. No change needed to:
   - calculationEngine.js (same math)
   - healthGuidance.js (same analysis)
   - nutritionApi.js (same API)
```

### Add a Feature: "Weekly Summary"

```
1. Add to constants.js
   DAYS_OF_WEEK = ['Mon', 'Tue', ...]

2. Create WeeklyAnalysis.jsx component
   Shows chart of 7 days

3. Update useDailyNutrition hook
   Load all 7 days from localStorage

4. Create calculateWeeklyStats() in calculationEngine.js
   - Average daily intake
   - Weekly trends
   - Best/worst days

5. Update App.jsx
   Show WeeklyAnalysis tab
```

---

## 🧪 Testing Architecture

### Unit Tests (Test Individual Functions)

```javascript
// Test calculationEngine.js
test('calculateTotalNutrition', () => {
  const foods = [{nutrition: {calories: 100}}]
  const result = calculateTotalNutrition(foods)
  expect(result.calories).toBe(100)
})

// Test healthGuidance.js
test('analyzeDailyNutrition', () => {
  const intake = {calories: 2000, protein: 50}
  const analysis = analyzeDailyNutrition(intake)
  expect(analysis.calories.status).toBe('Perfect')
})
```

### Integration Tests (Test Component + Hook)

```javascript
// Test useDailyNutrition hook
test('addFood adds to list', () => {
  const { addFood, getFoodsToday } = useDailyNutrition()
  addFood({nutrition: {calories: 95}})
  expect(getFoodsToday()).toHaveLength(1)
})
```

### End-to-End Tests (Test Entire Flow)

```javascript
// Test full user flow
test('user can add food and see total', () => {
  // Render App
  // Type in search box
  // Click result
  // Check dashboard updated
})
```

---

## 📈 Scalability Path

### Current (Single User, Today's Foods)
```
App → Hook → localStorage
```

### Phase 2 (History)
```
App → Hook → LocalStorage (enhanced)
  ├─ All past days
  ├─ Weekly stats
  └─ Monthly trends
```

### Phase 3 (Backend)
```
App → Hook → API Server → Database
  ├─ Multi-device sync
  ├─ User accounts
  └─ Cloud backup
```

### Phase 4 (Mobile)
```
React Web → React Native
  ├─ iOS app
  ├─ Android app
  └─ Shared code (hooks, services)
```

---

## 🚀 Performance Considerations

### Optimization Already Done
- ✅ `useMemo` in DailyDashboard (prevent recalculations)
- ✅ Separate component files (code splitting)
- ✅ CSS modules (prevent style conflicts)

### Future Optimizations
- [ ] Lazy load USDA API (debounce search)
- [ ] Virtual scroll for long food lists
- [ ] Compress localStorage with gzip
- [ ] Service workers for offline mode
- [ ] Code splitting for routes (when we add routing)

---

## 📝 Code Review Checklist

Before adding features, check:

- [ ] No direct component imports (use contexts/props)
- [ ] Business logic in services/utils, not components
- [ ] State management in hooks, not components
- [ ] Consistent naming (camelCase for JS, PascalCase for components)
- [ ] Proper error handling
- [ ] Comments for complex logic
- [ ] No magic numbers (use constants)
- [ ] Responsive design (mobile-first)
- [ ] Accessibility (alt text, labels, keyboard nav)

---

## 🎓 Learning Resources by Module

| Module | Learn | Practice |
|--------|-------|----------|
| Components | React docs | Add new component |
| Hooks | React Hooks guide | Create custom hook |
| Services | Fetch API | Replace with different API |
| Utils | Pure functions | Add calculation function |
| CSS | Flexbox/Grid | Add new theme |

---

That's the complete architecture! Understanding this helps you:
1. Add new features confidently
2. Debug issues faster
3. Scale without refactoring
4. Collaborate with other developers
