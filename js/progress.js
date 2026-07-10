// progress.js — now connected to the real Flask backend.

const progressForm = document.getElementById("progressForm");
const progressList = document.getElementById("progressList");
const emptyState = document.getElementById("emptyState");
const chartEmptyState = document.getElementById("chartEmptyState");
const canvas = document.getElementById("weightChart");

let chart = null;

progressForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const weight = parseFloat(document.getElementById("weight").value);
    const notes = document.getElementById("notes").value.trim();
    if (!weight) return;

    await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weight, notes }),
    });

    progressForm.reset();
    loadProgress();
});

async function loadProgress() {
    const response = await fetch("/api/progress");
    if (response.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const data = await response.json();
    render(data.logs || []);
}

function render(logs) {
    progressList.innerHTML = "";

    if (logs.length === 0) {
        emptyState.style.display = "block";
        chartEmptyState.style.display = "block";
        canvas.style.display = "none";
    } else {
        emptyState.style.display = "none";
        chartEmptyState.style.display = "none";
        canvas.style.display = "block";

        [...logs].reverse().forEach(function (log) {
            const li = document.createElement("li");
            li.className = "progress-item";
            li.innerHTML = `
                <div>
                    <div class="progress-weight">${log.weight_kg} kg</div>
                    <div class="progress-date">${log.log_date}</div>
                </div>
                <div class="progress-notes">${log.notes || ""}</div>
            `;
            progressList.appendChild(li);
        });
    }

    updateChart(logs);
}

function updateChart(logs) {
    const labels = logs.map((log) => log.log_date);
    const data = logs.map((log) => log.weight_kg);

    if (chart) {
        chart.data.labels = labels;
        chart.data.datasets[0].data = data;
        chart.update();
        return;
    }

    if (logs.length === 0) return;

    chart = new Chart(canvas, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Weight (kg)",
                data: data,
                borderColor: "#2E8B57",
                backgroundColor: "rgba(46, 139, 87, 0.12)",
                tension: 0.3,
                fill: true,
                pointBackgroundColor: "#2E8B57",
            }],
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: false } },
        },
    });
}

loadProgress();
