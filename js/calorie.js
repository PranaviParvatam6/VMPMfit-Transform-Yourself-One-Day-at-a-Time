// calories.js — BMR / TDEE calculator.
// This is a client-side-only calculation tool, no backend needed.
// Uses the Mifflin-St Jeor formula (a standard, widely-used estimate).

document.getElementById("calorieForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const age = parseFloat(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);
    const activity = parseFloat(document.getElementById("activity").value);
    const goal = document.getElementById("goal").value;

    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const maintenance = bmr * activity;

    let target = maintenance;
    if (goal === "lose") target = maintenance - 500;
    if (goal === "gain") target = maintenance + 300;

    document.getElementById("bmrValue").textContent = Math.round(bmr) + " kcal";
    document.getElementById("maintenanceValue").textContent = Math.round(maintenance) + " kcal";
    document.getElementById("targetValue").textContent = Math.round(target) + " kcal";
    document.getElementById("resultCard").style.display = "block";
});
