// dashboard.js — now connected to the real Flask backend.

document.addEventListener("DOMContentLoaded", async function () {
    const profileRes = await fetch("/api/profile");
    if (profileRes.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const profileData = await profileRes.json();
    const user = profileData.user;

    document.getElementById("welcomeMsg").textContent = "Welcome back, " + (user.full_name || "there") + "!";

    const calorieGoal = user.daily_calorie_target || 2000;
    const waterGoal = user.daily_water_target_ml || 2500;

    const [dietRes, waterRes] = await Promise.all([
        fetch("/api/diet"),
        fetch("/api/water"),
    ]);
    const dietData = await dietRes.json();
    const waterData = await waterRes.json();

    const totalCalories = (dietData.logs || []).reduce((sum, m) => sum + m.calories, 0);
    document.getElementById("caloriesValue").textContent = totalCalories + " / " + calorieGoal;
    document.getElementById("waterValue").textContent = (waterData.total_ml || 0) + " / " + waterGoal + " ml";
    document.getElementById("weightValue").textContent = user.weight_kg ? user.weight_kg + " kg" : "-- kg";
});

document.getElementById("logoutBtn").addEventListener("click", async function () {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "../index.html";
});
