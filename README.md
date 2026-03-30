# 🍎 Nutrition Tracker

A beginner-friendly, production-quality mobile/web app to track daily food intake and analyze nutrition (protein, fiber, vitamins, calories, carbs, fats).

## 📋 Features

✅ **Core Features (Built)**
- 🔍 Search foods from a database (USDA FoodData Central API + local database)
- ✍️ Manually add foods with custom nutrition values
- 📊 Automatic calculation of daily totals
- 📈 Daily summary dashboard with health guidance
- 💾 Local data storage (no login needed, no server)
- 🎨 Clean, responsive UI (mobile & desktop)
- ⚡ Instant feedback with nutritional analysis

📝 **Future Advanced Features**
- 📷 AI food recognition from images
- 🔍 Barcode scanning
- 📅 Weekly/monthly progress tracking
- 🎯 Custom health goals
- 📤 Export nutrition reports
- ☁️ Cloud backup with login

## 🏗️ Project Architecture

```
Nutrition Tracker
├── Frontend (React)
│   ├── Components (UI/presentation)
│   ├── Hooks (state management)
│   ├── Services (API calls & calculations)
│   └── Utils (constants & health logic)
└── Data
    ├── LocalStorage (browser storage)
    ├── USDA API (food nutrition data)
    └── Local Database (fallback foods)
```

### Design Philosophy

This app follows **separation of concerns**:
- **Components** = How things look
- **Hooks** = Managing state & lifecycle
- **Services** = Fetching data & calculations
- **Utils** = Business logic & constants

This makes the code:
- 🧪 **Easy to test** - each part is independent
- 🔄 **Reusable** - logic can be used in multiple places
- 📈 **Scalable** - easy to add features
- 🐛 **Easy to debug** - clear responsibility

## 📁 Project Structure

```
nutrition-tracker/
├── public/
│   ├── index.html              ← Main HTML file
│   └── favicon.ico
│
├── src/
│   ├── components/             ← React UI Components
│   │   ├── DailyDashboard.jsx  ← Shows totals & analysis
│   │   ├── DailyDashboard.css
│   │   ├── FoodSearch.jsx      ← Search & add foods
│   │   ├── FoodSearch.css
│   │   ├── AddFoodForm.jsx     ← Manual food entry
│   │   ├── AddFoodForm.css
│   │   ├── FoodList.jsx        ← Shows foods added today
│   │   └── FoodList.css
│   │
│   ├── services/               ← Business Logic
│   │   ├── nutritionApi.js     ← Fetch food data (USDA + local DB)
│   │   └── calculationEngine.js ← Math for nutrition totals
│   │
│   ├── hooks/                  ← React State Management
│   │   └── useDailyNutrition.js ← Manages daily nutrition state
│   │
│   ├── utils/                  ← Utilities & Constants
│   │   ├── constants.js        ← Recommended daily intake
│   │   └── healthGuidance.js   ← Health analysis & suggestions
│   │
│   ├── App.jsx                 ← Main app component
│   ├── App.css                 ← Main styles
│   └── index.js                ← React entry point
│
├── package.json                ← Project dependencies
└── README.md                   ← This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** v14+ ([download](https://nodejs.org/))
- **npm** (comes with Node.js)

Verify installation:
```bash
node --version  # Should show v14.0.0 or higher
npm --version   # Should show 6.0.0 or higher
```

### Installation (Step by Step)

#### 1️⃣ Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Cmd + Space`
- Type `terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

#### 2️⃣ Navigate to Project Directory

```bash
# Windows
cd "C:\Users\AJMAL ALI\New folder"

# Mac/Linux
cd ~/nutrition-tracker
```

#### 3️⃣ Install Dependencies

```bash
npm install
```

This will download all required packages listed in `package.json`. **This may take 2-3 minutes.**

#### 4️⃣ Start Development Server

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

If it doesn't open automatically, manually visit: **`http://localhost:3000`**

### 🎉 You're Done!

You should see:
- Green header with "🍎 Nutrition Tracker"
- Today's date
- Dashboard on the left
- Search/add food options on the right

## 📚 How to Use the App

### 1. Search for Foods

1. Type a food name in the search box (e.g., "apple", "chicken")
2. Results appear instantly from the local database or USDA API
3. Click a result to add it to your daily list

**Tips:**
- Common foods load from the local database (instant)
- Less common foods are fetched from USDA API
- Local database is always available (no internet needed)

### 2. Add Food Manually

1. Click **"+ Add Manually"** button
2. Enter food name and nutrition values
3. Click **"✓ Add Food"**

**Why manual entry?**
- For home-cooked meals
- For your own recipes
- When database doesn't have the food

### 3. View Daily Summary

The dashboard automatically shows:
- **Total Calories** - Compare to 2000 cal goal
- **Macros** (Protein, Carbs, Fat, Fiber)
- **Status** for each nutrient (Perfect/Low/High)
- **Suggestions** for improvement
- **Motivation** message

**Color Codes:**
- 🟢 **Green** = Perfect! Within 90-110% of recommended
- 🟠 **Orange** = Warning - slightly off (80-90% or 110-120%)
- 🔴 **Red** = Alert - significantly off (< 80% or > 120%)

### 4. Remove Foods

- Click the **✕** button on any food card to remove it
- Click **🗑️ Clear All Foods** to reset the day

## 🔧 Understanding the Code

### How Data Flows

```
User Types → FoodSearch Component
                     ↓
              nutritionApi.js (searches)
                     ↓
            Returns food options
                     ↓
        User clicks → addFood(food)
                     ↓
         useDailyNutrition Hook
      (stores in localStorage)
                     ↓
         calculationEngine.js
      (calculates totals)
                     ↓
      healthGuidance.js (analyzes)
                     ↓
         DailyDashboard displays
```

### Component Communication

```
App (main)
├── useDailyNutrition
│   • Manages state
│   • Saves to localStorage
│
├── FoodSearch
│   • User searches
│   • Calls onFoodSelected()
│
├── AddFoodForm
│   • User enters manually
│   • Calls onFoodAdded()
│
├── FoodList
│   • Shows foods added
│   • Calls onRemoveFood()
│
└── DailyDashboard
    • Shows analysis
    • Uses healthGuidance.js
```

### Key Files Explained

#### `constants.js`
- **What:** Recommended daily nutrition values
- **Why separate:** Easy to update guidelines later

```javascript
RECOMMENDED_DAILY_INTAKE = {
  calories: 2000,
  protein: 50,
  carbs: 300,
  fat: 65,
  fiber: 25
}
```

#### `healthGuidance.js`
- **What:** Logic to analyze nutrition
- **How:** Compares actual vs recommended, returns status

```javascript
analyzeDailyNutrition({
  calories: 1500,
  protein: 40,
  ...
})
// Returns status for each nutrient
```

#### `calculationEngine.js`
- **What:** Math functions
- **Examples:** Summing totals, calculating macros

```javascript
calculateTotalNutrition([food1, food2, food3])
// Returns {calories: 600, protein: 30, ...}
```

#### `nutritionApi.js`
- **What:** Fetches food data
- **Sources:** USDA API + local fallback database

#### `useDailyNutrition()`
- **What:** React hook for state management
- **Stores:** Foods in localStorage
- **Recalculates:** Totals automatically

## 🧪 Testing the App

### Test Scenario 1: Search Foods
1. Open app
2. Type "apple" in search
3. Should see apple results
4. Click one to add
5. Check if it appears in "Today's Foods"

### Test Scenario 2: Manual Entry
1. Click "Add Manually"
2. Enter:
   - Name: "My Smoothie"
   - Calories: 350
   - Protein: 25
   - Carbs: 40
   - Fat: 8
   - Fiber: 5
3. Click "Add Food"
4. Should appear in list and update dashboard

### Test Scenario 3: Check Dashboard Updates
1. Add several foods
2. Check totals update automatically
3. Check status colors change
4. Refresh page - foods should still be there (localStorage)

### Test Scenario 4: Remove Foods
1. Add a food
2. Click ✕ button
3. Food should disappear
4. Totals should recalculate

## 🔄 How Data Persists

The app uses **localStorage** - a feature built into web browsers to store small amounts of data locally.

```javascript
// Data is stored with a key pattern:
localStorage.setItem('foods-2024-03-30', JSON.stringify(foods))

// When you close and reopen the browser:
// The app loads foods from localStorage
// Data persists until you clear browser cache
```

**Important:**
- Data is stored **only in your browser**
- Data is **not sent to any server**
- Clearing browser cache = losing data
- Different browsers have separate storage
- Different devices have separate storage

## 📦 Production Build

### Create Optimized Version

```bash
npm run build
```

This creates a `build/` folder with optimized files ready for deployment.

**What happens:**
- React code is minified (smaller)
- CSS is optimized
- Images are compressed
- Code splitting for faster loading

**Deployment options:**
- Vercel (free, recommended)
- Netlify (free)
- GitHub Pages (free)
- AWS Amplify
- Firebase Hosting

## 🚀 Future Improvements

### Phase 1: Core Features ✅
- ✅ Search foods
- ✅ Manual entry
- ✅ Calculate totals
- ✅ Local storage

### Phase 2: Enhanced Features
- [ ] Weekly progress charts
- [ ] Custom health goals
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Export to PDF

### Phase 3: Advanced AI Features
- [ ] Camera food recognition
- [ ] Barcode scanning
- [ ] Recipe nutrition calculator
- [ ] Meal planning

### Phase 4: Backend & Scaling
- [ ] User authentication (login/signup)
- [ ] Cloud database (Firebase/MongoDB)
- [ ] Sync across devices
- [ ] Share nutrition data with doctors
- [ ] Mobile app (React Native)

## 🛠️ Troubleshooting

### Problem: `npm start` doesn't work

**Solution:**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Problem: Port 3000 is already in use

**Solution:**
```bash
# Use a different port
PORT=3001 npm start
```

### Problem: "Cannot find module' errors

**Solution:**
```bash
# Reinstall dependencies
npm install
```

### Problem: Foods not saving after refresh

**Solution:**
- Check if localStorage is enabled (sometimes disabled in private browsing)
- Open DevTools (F12) → Application → Local Storage → Check data

## 📖 Learning Resources

### React Basics
- [React Official Docs](https://react.dev)
- [React Hooks Guide](https://react.dev/reference/react)
- [Components](https://react.dev/learn/your-first-component)

### JavaScript
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

### Web APIs
- [LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

### APIs Used
- [USDA FoodData Central](https://fdc.nal.usda.gov/api-key-signup.html)
- [date-fns (date library)](https://date-fns.org/)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Want to improve this app? Here's how:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you have questions:
1. Check the README again
2. Search JavaScript/React docs
3. Check browser DevTools (F12) for errors
4. Ask on Stack Overflow

## 🎓 Learning Path

After completing this project, learn:

1. **Backend Development**
   - Node.js + Express
   - Database (MongoDB, PostgreSQL)
   - REST APIs

2. **Advanced React**
   - Context API
   - Redux for state management
   - Next.js for production apps

3. **Data Science**
   - Food recommendation systems
   - Nutrition analysis ML models
   - Predictive health analytics

4. **Mobile**
   - React Native (iOS/Android)
   - Flutter (alternative)

---

**Happy coding! 🚀**

Remember: Great apps are built step by step, test thoroughly, and keep learning!
