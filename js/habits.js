// habit.js — connected to the real Flask backend.

const habitForm = document.getElementById("habitForm");
const habitList = document.getElementById("habitList");
const emptyState = document.getElementById("emptyState");

habitForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const nameInput = document.getElementById("habitName");
    const name = nameInput.value.trim();
    if (!name) return;

    await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
    });

    nameInput.value = "";
    loadHabits();
});

async function loadHabits() {
    const response = await fetch("/api/habits");
    if (response.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const data = await response.json();
    render(data.habits || []);
}

function render(habits) {
    habitList.innerHTML = "";

    if (habits.length === 0) {
        emptyState.style.display = "block";
        return;
    }
    emptyState.style.display = "none";

    habits.forEach(function (habit) {
        const li = document.createElement("li");
        li.className = "habit-item" + (habit.is_done_today ? " done" : "");
        li.innerHTML = `
            <div class="habit-left">
                <input type="checkbox" class="habit-checkbox" ${habit.is_done_today ? "checked" : ""}>
                <div>
                    <div class="habit-name">${habit.name}</div>
                    <div class="habit-streak">🔥 ${habit.streak} day streak</div>
                </div>
            </div>
            <button class="delete-habit">Delete</button>
        `;

        li.querySelector(".habit-checkbox").addEventListener("change", async function () {
            await fetch(`/api/habits/${habit.id}/toggle`, { method: "POST" });
            loadHabits();
        });

        li.querySelector(".delete-habit").addEventListener("click", async function () {
            await fetch(`/api/habits/${habit.id}`, { method: "DELETE" });
            loadHabits();
        });

        habitList.appendChild(li);
    });
}

loadHabits();
