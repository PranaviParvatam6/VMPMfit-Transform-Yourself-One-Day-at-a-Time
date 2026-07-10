// diet.js — now connected to the real Flask backend.

const calorieGoal = 2000;

const mealForm = document.getElementById("mealForm");
const mealList = document.getElementById("mealList");
const emptyState = document.getElementById("emptyState");
const totalCaloriesEl = document.getElementById("totalCalories");
const progressFill = document.getElementById("progressFill");

document.getElementById("calorieGoal").textContent = calorieGoal;

mealForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const foodName = document.getElementById("foodName").value.trim();
    const calories = parseInt(document.getElementById("calories").value, 10);
    const mealType = document.getElementById("mealType").value;
    if (!foodName || !calories || !mealType) return;

    await fetch("/api/diet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodName, calories, mealType }),
    });

    mealForm.reset();
    loadMeals();
});

async function loadMeals() {
    const response = await fetch("/api/diet");
    if (response.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const data = await response.json();
    render(data.logs || []);
}

function render(meals) {
    mealList.innerHTML = "";

    if (meals.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
        meals.forEach(function (meal) {
            const li = document.createElement("li");
            li.className = "meal-item";
            li.innerHTML = `
                <div>
                    <div class="meal-name">${meal.food_name}</div>
                    <div class="meal-type">${meal.meal_type}</div>
                </div>
                <div class="meal-calories">${meal.calories} kcal</div>
            `;
            mealList.appendChild(li);
        });
    }

    const total = meals.reduce((sum, meal) => sum + meal.calories, 0);
    totalCaloriesEl.textContent = total;
    const percent = Math.min((total / calorieGoal) * 100, 100);
    progressFill.style.width = percent + "%";
}

loadMeals();
