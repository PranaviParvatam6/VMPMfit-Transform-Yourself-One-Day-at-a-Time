// profile.js — now connected to the real Flask backend.

const profileForm = document.getElementById("profileForm");
const saveMsg = document.getElementById("saveMsg");

async function loadProfile() {
    const response = await fetch("/api/profile");
    if (response.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const data = await response.json();
    const user = data.user;

    document.getElementById("fullName").value = user.full_name || "";
    document.getElementById("age").value = user.age || "";
    document.getElementById("gender").value = user.gender || "";
    document.getElementById("height").value = user.height_cm || "";
    document.getElementById("currentWeight").value = user.weight_kg || "";
    document.getElementById("goal").value = user.goal || "";
    document.getElementById("calorieTarget").value = user.daily_calorie_target || 2000;
    document.getElementById("waterTarget").value = user.daily_water_target_ml || 2500;
}

profileForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const profileData = {
        fullName: document.getElementById("fullName").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        height: document.getElementById("height").value,
        currentWeight: document.getElementById("currentWeight").value,
        goal: document.getElementById("goal").value,
        calorieTarget: document.getElementById("calorieTarget").value,
        waterTarget: document.getElementById("waterTarget").value,
    };

    const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
    });
    const data = await response.json();

    saveMsg.textContent = data.success ? "Changes saved!" : "Something went wrong.";
    setTimeout(function () { saveMsg.textContent = ""; }, 2500);
});

loadProfile();
