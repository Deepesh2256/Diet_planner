// Diet and Nutrition Planner Application

// Disease and nutrition data
const diseaseData = {
    "diabetes": {
        "name": "Diabetes",
        "dietaryGuidelines": [
            "Focus on high-fiber, low-glycemic index carbohydrates",
            "Aim for 14g fiber per 1000 calories consumed",
            "Choose whole grains, vegetables, and legumes",
            "Limit refined sugars and processed foods",
            "Monitor carbohydrate portions - 45-60% of total calories",
            "Include lean proteins and healthy fats"
        ],
        "foodsToInclude": [
            "Whole grain breads and cereals",
            "Brown rice and quinoa",
            "Non-starchy vegetables (broccoli, spinach, peppers)",
            "Legumes (beans, lentils, chickpeas)",
            "Lean proteins (fish, poultry, tofu)",
            "Nuts and seeds",
            "Low-fat dairy products"
        ],
        "foodsToAvoid": [
            "White bread and refined grains",
            "Sugary drinks and desserts",
            "Processed and fried foods",
            "High-sugar fruits in large quantities",
            "Trans fats and saturated fats"
        ],
        "macronutrients": {
            "carbs": "45-60%",
            "protein": "15-20%",
            "fat": "20-35%"
        }
    },
    "hypertension": {
        "name": "Hypertension (High Blood Pressure)",
        "dietaryGuidelines": [
            "Follow DASH (Dietary Approaches to Stop Hypertension) diet",
            "Limit sodium to less than 2,300mg per day (ideally 1,500mg)",
            "Increase potassium, calcium, and magnesium intake",
            "Consume 4-5 servings of fruits and vegetables daily",
            "Choose whole grains over refined grains",
            "Include low-fat dairy products"
        ],
        "foodsToInclude": [
            "Fresh fruits (bananas, oranges, berries)",
            "Vegetables (leafy greens, tomatoes, carrots)",
            "Whole grains (oats, brown rice, whole wheat)",
            "Low-fat dairy (milk, yogurt, cheese)",
            "Lean proteins (fish, poultry, legumes)",
            "Nuts and seeds",
            "Olive oil and healthy fats"
        ],
        "foodsToAvoid": [
            "High-sodium foods (processed meats, canned soups)",
            "Fast food and restaurant meals",
            "Pickled foods and salty snacks",
            "Excessive alcohol",
            "High-fat dairy products"
        ],
        "macronutrients": {
            "carbs": "50-55%",
            "protein": "18%",
            "fat": "27%"
        }
    },
    "heart_disease": {
        "name": "Heart Disease",
        "dietaryGuidelines": [
            "Adopt Mediterranean-style eating pattern",
            "Limit saturated fats to less than 6% of daily calories",
            "Choose monounsaturated and polyunsaturated fats",
            "Consume omega-3 rich fish 2-3 times per week",
            "Eat plenty of fruits, vegetables, and whole grains",
            "Limit cholesterol to 150mg per day"
        ],
        "foodsToInclude": [
            "Oily fish (salmon, mackerel, sardines)",
            "Fruits and vegetables (berries, leafy greens)",
            "Whole grains and legumes",
            "Nuts and seeds (almonds, walnuts)",
            "Olive oil and avocados",
            "Low-fat dairy products",
            "Lean poultry without skin"
        ],
        "foodsToAvoid": [
            "Saturated fats (fatty meats, full-fat dairy)",
            "Trans fats and hydrogenated oils",
            "Processed and red meats",
            "High-sodium foods",
            "Sugary drinks and desserts",
            "Fried foods"
        ],
        "macronutrients": {
            "carbs": "50-55%",
            "protein": "15-20%",
            "fat": "25-35%"
        }
    },
    "kidney_disease": {
        "name": "Kidney Disease",
        "dietaryGuidelines": [
            "Restrict protein intake (0.6-0.8g per kg body weight)",
            "Limit phosphorus and potassium intake",
            "Control sodium to reduce fluid retention",
            "Monitor fluid intake based on kidney function",
            "Choose high-quality proteins when consuming",
            "Work with dietitian for personalized plan"
        ],
        "foodsToInclude": [
            "Low-protein grains (white rice, white bread)",
            "Low-phosphorus proteins (egg whites, fish)",
            "Low-potassium fruits (apples, berries, grapes)",
            "Low-potassium vegetables (cabbage, cauliflower)",
            "Healthy fats (olive oil, canola oil)"
        ],
        "foodsToAvoid": [
            "High-protein foods (red meat, dairy)",
            "High-potassium foods (bananas, oranges, potatoes)",
            "High-phosphorus foods (nuts, seeds, whole grains)",
            "Processed and packaged foods",
            "Salt substitutes containing potassium"
        ],
        "macronutrients": {
            "carbs": "55-65%",
            "protein": "10-15%",
            "fat": "25-35%"
        }
    },
    "obesity": {
        "name": "Obesity",
        "dietaryGuidelines": [
            "Create caloric deficit of 500-750 calories per day",
            "Focus on portion control and mindful eating",
            "Increase fiber intake to 25-35g per day",
            "Choose nutrient-dense, low-calorie foods",
            "Eat regular meals to avoid excessive hunger",
            "Stay hydrated with water throughout the day"
        ],
        "foodsToInclude": [
            "Non-starchy vegetables (broccoli, spinach, peppers)",
            "Lean proteins (chicken breast, fish, tofu)",
            "Whole grains in moderate portions",
            "Fresh fruits (berries, apples, citrus)",
            "Legumes and beans",
            "Low-fat dairy products",
            "Healthy fats in small amounts"
        ],
        "foodsToAvoid": [
            "High-calorie processed foods",
            "Sugary drinks and desserts",
            "Fried and fast foods",
            "Large portion sizes",
            "High-fat snacks and chips",
            "Alcohol in excess"
        ],
        "macronutrients": {
            "carbs": "45-50%",
            "protein": "20-25%",
            "fat": "25-30%"
        }
    },
    "cancer": {
        "name": "Cancer",
        "dietaryGuidelines": [
            "Maintain adequate calorie and protein intake",
            "Consume 25-30 kcal per kg body weight daily",
            "Focus on antioxidant-rich foods",
            "Eat small, frequent meals to manage side effects",
            "Stay well-hydrated",
            "Choose easy-to-digest foods during treatment"
        ],
        "foodsToInclude": [
            "High-protein foods (lean meats, eggs, dairy)",
            "Colorful fruits and vegetables",
            "Whole grains and legumes",
            "Healthy fats (olive oil, nuts, avocados)",
            "Fortified foods and nutritional supplements",
            "Ginger and peppermint for nausea"
        ],
        "foodsToAvoid": [
            "Raw or undercooked foods during treatment",
            "High-mercury fish",
            "Excessive alcohol",
            "Highly processed foods",
            "Foods high in added sugars",
            "Grapefruit (may interact with medications)"
        ],
        "macronutrients": {
            "carbs": "45-50%",
            "protein": "20-25%",
            "fat": "30-35%"
        }
    },
    "osteoporosis": {
        "name": "Osteoporosis",
        "dietaryGuidelines": [
            "Consume 1000-1200mg calcium daily",
            "Get 400-800 IU vitamin D daily",
            "Include weight-bearing exercise",
            "Limit caffeine and alcohol",
            "Ensure adequate protein intake",
            "Avoid excessive sodium intake"
        ],
        "foodsToInclude": [
            "Dairy products (milk, yogurt, cheese)",
            "Leafy green vegetables (kale, broccoli)",
            "Fortified foods (cereals, plant-based milks)",
            "Canned fish with bones (sardines, salmon)",
            "Tofu and tempeh",
            "Almonds and sesame seeds"
        ],
        "foodsToAvoid": [
            "Excessive caffeine (limit to 2-3 cups coffee/day)",
            "High-sodium foods",
            "Excessive alcohol",
            "Very high-fiber foods (can reduce calcium absorption)",
            "Oxalate-rich foods in excess (spinach, rhubarb)"
        ],
        "macronutrients": {
            "carbs": "50-55%",
            "protein": "15-20%",
            "fat": "25-30%"
        }
    },
    "pcos": {
        "name": "PCOS (Polycystic Ovary Syndrome)",
        "dietaryGuidelines": [
            "Follow low-glycemic index diet",
            "Control carbohydrate portions (1-3 per meal)",
            "Include omega-3 fatty acids",
            "Maintain regular meal timing",
            "Focus on anti-inflammatory foods",
            "Consider intermittent fasting under guidance"
        ],
        "foodsToInclude": [
            "Low-GI carbs (quinoa, sweet potatoes, oats)",
            "Lean proteins (fish, poultry, legumes)",
            "Omega-3 rich foods (salmon, walnuts, flaxseeds)",
            "Non-starchy vegetables",
            "Anti-inflammatory spices (turmeric, cinnamon)",
            "High-fiber foods"
        ],
        "foodsToAvoid": [
            "Refined carbohydrates and sugars",
            "Processed and packaged foods",
            "High-GI fruits in excess",
            "Saturated and trans fats",
            "Excessive caffeine",
            "Large carbohydrate portions at one meal"
        ],
        "macronutrients": {
            "carbs": "30-45%",
            "protein": "20-25%",
            "fat": "30-35%"
        }
    }
};

// Activity level multipliers
const activityMultipliers = {
    "sedentary": 1.2,
    "lightly_active": 1.375,
    "moderately_active": 1.55,
    "very_active": 1.725,
    "extremely_active": 1.9
};

// Sample meal plans based on calorie ranges
const sampleMealPlans = {
    low: { // <1500 calories
        breakfast: "Oatmeal with berries and almonds (300-350 calories)",
        morning_snack: "Greek yogurt with cucumber slices (100-120 calories)",
        lunch: "Grilled chicken salad with mixed vegetables (350-400 calories)",
        afternoon_snack: "Apple with 1 tbsp almond butter (150-180 calories)",
        dinner: "Baked fish with steamed broccoli and quinoa (400-450 calories)",
        evening_snack: "Herbal tea with 5-6 nuts (80-100 calories)"
    },
    moderate: { // 1500-2000 calories
        breakfast: "Vegetable omelet with whole grain toast (400-450 calories)",
        morning_snack: "Mixed berries with low-fat yogurt (120-150 calories)",
        lunch: "Quinoa bowl with grilled vegetables and chickpeas (450-500 calories)",
        afternoon_snack: "Hummus with carrot sticks (150-180 calories)",
        dinner: "Lean beef with sweet potato and green beans (500-550 calories)",
        evening_snack: "Greek yogurt with nuts (180-220 calories)"
    },
    high: { // >2000 calories
        breakfast: "Smoothie bowl with fruits, nuts, and seeds (500-550 calories)",
        morning_snack: "Whole grain crackers with cheese (200-250 calories)",
        lunch: "Salmon with brown rice and roasted vegetables (600-650 calories)",
        afternoon_snack: "Trail mix with dried fruits (250-300 calories)",
        dinner: "Chicken stir-fry with quinoa and mixed vegetables (650-700 calories)",
        evening_snack: "Greek yogurt parfait with granola (250-300 calories)"
    }
};

// DOM elements
const form = document.getElementById('dietForm');
const loadingSection = document.getElementById('loadingState');
const resultsSection = document.getElementById('resultsSection');
const heightUnitSelect = document.getElementById('heightUnit');
const heightInchesDiv = document.getElementById('heightInches');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
});

function setupEventListeners() {
    // Form submission - prevent default and handle manually
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmit();
    });
    
    // Height unit change
    heightUnitSelect.addEventListener('change', function() {
        if (this.value === 'ft') {
            heightInchesDiv.classList.remove('hidden');
        } else {
            heightInchesDiv.classList.add('hidden');
        }
    });
    
    // PDF download
    document.getElementById('downloadPdf').addEventListener('click', generatePDF);
    
    // Remove HTML5 validation to avoid conflicts
    form.setAttribute('novalidate', 'novalidate');
}

function handleFormSubmit() {
    clearErrors();
    
    if (validateForm()) {
        showLoading();
        
        // Simulate processing time
        setTimeout(() => {
            const formData = collectFormData();
            const results = calculateResults(formData);
            displayResults(results);
            hideLoading();
            showResults();
        }, 2000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.closest('.form-group').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
    }
}

function validateForm() {
    let isValid = true;
    
    // Age validation
    const ageInput = document.getElementById('age');
    const age = parseInt(ageInput.value);
    if (!ageInput.value.trim() || isNaN(age) || age < 1 || age > 120) {
        showError('ageError', 'Please enter a valid age between 1 and 120');
        isValid = false;
    }
    
    // Gender validation
    const genderInput = document.getElementById('gender');
    if (!genderInput.value) {
        showError('genderError', 'Please select your gender');
        isValid = false;
    }
    
    // Height validation
    const heightInput = document.getElementById('height');
    const heightUnit = document.getElementById('heightUnit').value;
    const height = parseFloat(heightInput.value);
    
    if (!heightInput.value.trim() || isNaN(height) || height <= 0) {
        showError('heightError', 'Please enter a valid height');
        isValid = false;
    } else if (heightUnit === 'ft' && (height > 8 || height < 3)) {
        showError('heightError', 'Height should be between 3-8 feet');
        isValid = false;
    } else if (heightUnit === 'cm' && (height > 250 || height < 100)) {
        showError('heightError', 'Height should be between 100-250 cm');
        isValid = false;
    } else if (heightUnit === 'ft') {
        // Validate inches if feet is selected
        const inchesInput = document.getElementById('inches');
        const inches = parseFloat(inchesInput.value) || 0;
        if (inches < 0 || inches >= 12) {
            showError('heightError', 'Inches should be between 0-11');
            isValid = false;
        }
    }
    
    // Weight validation
    const weightInput = document.getElementById('weight');
    const weightUnit = document.getElementById('weightUnit').value;
    const weight = parseFloat(weightInput.value);
    
    if (!weightInput.value.trim() || isNaN(weight) || weight <= 0) {
        showError('weightError', 'Please enter a valid weight');
        isValid = false;
    } else if (weightUnit === 'kg' && (weight > 300 || weight < 20)) {
        showError('weightError', 'Weight should be between 20-300 kg');
        isValid = false;
    } else if (weightUnit === 'lbs' && (weight > 660 || weight < 44)) {
        showError('weightError', 'Weight should be between 44-660 lbs');
        isValid = false;
    }
    
    // Activity level validation
    const activityLevelInput = document.getElementById('activityLevel');
    if (!activityLevelInput.value) {
        showError('activityError', 'Please select your activity level');
        isValid = false;
    }
    
    return isValid;
}

function collectFormData() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const heightValue = parseFloat(document.getElementById('height').value);
    const heightUnit = document.getElementById('heightUnit').value;
    const weightValue = parseFloat(document.getElementById('weight').value);
    const weightUnit = document.getElementById('weightUnit').value;
    const activityLevel = document.getElementById('activityLevel').value;
    
    // Convert height to cm
    let heightInCm;
    if (heightUnit === 'ft') {
        const inches = parseFloat(document.getElementById('inches').value) || 0;
        heightInCm = (heightValue * 12 + inches) * 2.54;
    } else {
        heightInCm = heightValue;
    }
    
    // Convert weight to kg
    let weightInKg;
    if (weightUnit === 'lbs') {
        weightInKg = weightValue / 2.205;
    } else {
        weightInKg = weightValue;
    }
    
    // Collect selected diseases
    const diseases = [];
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach(checkbox => {
        diseases.push(checkbox.value);
    });
    
    return {
        age,
        gender,
        height: heightInCm,
        weight: weightInKg,
        activityLevel,
        diseases
    };
}

function calculateResults(data) {
    // Calculate BMI
    const bmi = data.weight / Math.pow(data.height / 100, 2);
    
    // Calculate BMR using Harris-Benedict equation
    let bmr;
    if (data.gender === 'male') {
        bmr = 88.362 + (13.397 * data.weight) + (4.799 * data.height) - (5.677 * data.age);
    } else {
        bmr = 447.593 + (9.247 * data.weight) + (3.098 * data.height) - (4.330 * data.age);
    }
    
    // Calculate daily calories
    const dailyCalories = Math.round(bmr * activityMultipliers[data.activityLevel]);
    
    // Get BMI status
    const bmiStatus = getBMIStatus(bmi);
    
    // Calculate macronutrients based on diseases or default
    const macronutrients = calculateMacronutrients(data.diseases, dailyCalories);
    
    // Get dietary recommendations
    const dietaryRecommendations = getDietaryRecommendations(data.diseases);
    
    // Get sample meal plan
    const mealPlan = getSampleMealPlan(dailyCalories);
    
    return {
        bmi: Math.round(bmi * 10) / 10,
        bmiStatus,
        dailyCalories,
        macronutrients,
        dietaryRecommendations,
        mealPlan,
        diseases: data.diseases
    };
}

function getBMIStatus(bmi) {
    if (bmi < 18.5) {
        return { status: 'Underweight', class: 'status--warning' };
    } else if (bmi <= 24.9) {
        return { status: 'Normal Weight', class: 'status--success' };
    } else if (bmi <= 29.9) {
        return { status: 'Overweight', class: 'status--warning' };
    } else {
        return { status: 'Obese', class: 'status--error' };
    }
}

function calculateMacronutrients(diseases, calories) {
    // Default macronutrient distribution
    let carbs = 50, protein = 20, fat = 30;
    
    // Adjust based on diseases
    if (diseases.includes('diabetes') || diseases.includes('pcos')) {
        carbs = 40; protein = 25; fat = 35;
    } else if (diseases.includes('kidney_disease')) {
        carbs = 60; protein = 12; fat = 28;
    } else if (diseases.includes('obesity')) {
        carbs = 45; protein = 25; fat = 30;
    } else if (diseases.includes('cancer')) {
        carbs = 45; protein = 25; fat = 30;
    }
    
    return {
        carbs: {
            percentage: carbs,
            grams: Math.round((calories * carbs / 100) / 4)
        },
        protein: {
            percentage: protein,
            grams: Math.round((calories * protein / 100) / 4)
        },
        fat: {
            percentage: fat,
            grams: Math.round((calories * fat / 100) / 9)
        }
    };
}

function getDietaryRecommendations(diseases) {
    if (diseases.length === 0) {
        return {
            guidelines: [
                "Maintain a balanced diet with variety",
                "Eat plenty of fruits and vegetables",
                "Choose whole grains over refined grains",
                "Include lean proteins in each meal",
                "Stay hydrated throughout the day",
                "Practice portion control"
            ],
            foodsToInclude: [
                "Variety of colorful fruits and vegetables",
                "Whole grains (brown rice, quinoa, oats)",
                "Lean proteins (fish, poultry, legumes)",
                "Healthy fats (nuts, seeds, olive oil)",
                "Low-fat dairy products",
                "Water and herbal teas"
            ],
            foodsToAvoid: [
                "Highly processed foods",
                "Excessive sugar and refined carbs",
                "Trans fats and excessive saturated fats",
                "Excessive sodium",
                "Sugary beverages",
                "Excessive alcohol"
            ]
        };
    }
    
    // Combine recommendations from all diseases
    const allGuidelines = new Set();
    const allFoodsToInclude = new Set();
    const allFoodsToAvoid = new Set();
    
    diseases.forEach(disease => {
        if (diseaseData[disease]) {
            diseaseData[disease].dietaryGuidelines.forEach(guideline => allGuidelines.add(guideline));
            diseaseData[disease].foodsToInclude.forEach(food => allFoodsToInclude.add(food));
            diseaseData[disease].foodsToAvoid.forEach(food => allFoodsToAvoid.add(food));
        }
    });
    
    return {
        guidelines: Array.from(allGuidelines),
        foodsToInclude: Array.from(allFoodsToInclude),
        foodsToAvoid: Array.from(allFoodsToAvoid),
        diseaseNames: diseases.map(disease => diseaseData[disease]?.name || disease)
    };
}

function getSampleMealPlan(calories) {
    if (calories < 1500) {
        return sampleMealPlans.low;
    } else if (calories <= 2000) {
        return sampleMealPlans.moderate;
    } else {
        return sampleMealPlans.high;
    }
}

function displayResults(results) {
    // Display BMI
    document.getElementById('bmiValue').textContent = results.bmi;
    const bmiStatusElement = document.getElementById('bmiStatus');
    bmiStatusElement.textContent = results.bmiStatus.status;
    bmiStatusElement.className = `status ${results.bmiStatus.class}`;
    
    // Display daily calories
    document.getElementById('dailyCalories').textContent = results.dailyCalories.toLocaleString();
    
    // Display macronutrients
    displayMacronutrients(results.macronutrients);
    
    // Display dietary guidelines
    displayDietaryGuidelines(results.dietaryRecommendations);
    
    // Display foods to include
    displayFoodsToInclude(results.dietaryRecommendations.foodsToInclude);
    
    // Display foods to avoid
    displayFoodsToAvoid(results.dietaryRecommendations.foodsToAvoid);
    
    // Display sample meal plan
    displayMealPlan(results.mealPlan);
}

function displayMacronutrients(macros) {
    const container = document.getElementById('macronutrientBreakdown');
    container.innerHTML = `
        <div class="macro-item">
            <div class="macro-name">Carbohydrates</div>
            <div class="macro-percentage">${macros.carbs.percentage}%</div>
            <div class="macro-grams">${macros.carbs.grams}g per day</div>
        </div>
        <div class="macro-item">
            <div class="macro-name">Protein</div>
            <div class="macro-percentage">${macros.protein.percentage}%</div>
            <div class="macro-grams">${macros.protein.grams}g per day</div>
        </div>
        <div class="macro-item">
            <div class="macro-name">Fat</div>
            <div class="macro-percentage">${macros.fat.percentage}%</div>
            <div class="macro-grams">${macros.fat.grams}g per day</div>
        </div>
    `;
}

function displayDietaryGuidelines(recommendations) {
    const container = document.getElementById('dietaryGuidelines');
    const guidelinesList = recommendations.guidelines.map(guideline => 
        `<li>${guideline}</li>`
    ).join('');
    
    container.innerHTML = `<ul class="guidelines-list">${guidelinesList}</ul>`;
}

function displayFoodsToInclude(foods) {
    const container = document.getElementById('foodsToInclude');
    const foodsList = foods.map(food => `<li>${food}</li>`).join('');
    container.innerHTML = `<ul class="food-list">${foodsList}</ul>`;
}

function displayFoodsToAvoid(foods) {
    const container = document.getElementById('foodsToAvoid');
    const foodsList = foods.map(food => `<li>${food}</li>`).join('');
    container.innerHTML = `<div class="foods-to-avoid"><ul class="food-list">${foodsList}</ul></div>`;
}

function displayMealPlan(mealPlan) {
    const container = document.getElementById('sampleMealPlan');
    const meals = [
        { name: 'Breakfast', content: mealPlan.breakfast },
        { name: 'Morning Snack', content: mealPlan.morning_snack },
        { name: 'Lunch', content: mealPlan.lunch },
        { name: 'Afternoon Snack', content: mealPlan.afternoon_snack },
        { name: 'Dinner', content: mealPlan.dinner },
        { name: 'Evening Snack', content: mealPlan.evening_snack }
    ];
    
    const mealsHTML = meals.map(meal => `
        <div class="meal-item">
            <div class="meal-time">${meal.name}</div>
            <div class="meal-description">${meal.content}</div>
        </div>
    `).join('');
    
    container.innerHTML = `<div class="meal-plan">${mealsHTML}</div>`;
}

function showLoading() {
    loadingSection.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    loadingSection.scrollIntoView({ behavior: 'smooth' });
}

function hideLoading() {
    loadingSection.classList.add('hidden');
}

function showResults() {
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

function generatePDF() {
    // Hide elements that shouldn't be in PDF
    const elementsToHide = document.querySelectorAll('.form-section, .loading-section, #downloadPdf');
    elementsToHide.forEach(element => {
        element.style.display = 'none';
    });
    
    // Add print title
    const resultsHeader = document.querySelector('.results-header h2');
    const originalTitle = resultsHeader.textContent;
    resultsHeader.textContent = 'Personalized Diet & Nutrition Plan Report';
    
    // Trigger print dialog
    window.print();
    
    // Restore elements after printing
    setTimeout(() => {
        elementsToHide.forEach(element => {
            element.style.display = '';
        });
        resultsHeader.textContent = originalTitle;
    }, 100);
}