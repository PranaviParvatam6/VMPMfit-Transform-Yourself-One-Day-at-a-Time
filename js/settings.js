// settings.js — connected to the real Flask backend.

document.getElementById("passwordForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmNewPassword = document.getElementById("confirmNewPassword").value;
    const msg = document.getElementById("passwordMsg");
    msg.textContent = "";
    msg.style.color = "#d9534f";

    if (newPassword !== confirmNewPassword) {
        msg.textContent = "New passwords do not match.";
        return;
    }

    const response = await fetch("/api/settings/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await response.json();

    if (data.success) {
        msg.style.color = "#2E8B57";
        msg.textContent = "Password updated successfully.";
        document.getElementById("passwordForm").reset();
    } else {
        msg.textContent = data.message;
    }
});

document.getElementById("deleteAccountBtn").addEventListener("click", async function () {
    const confirmed = confirm("Are you sure? This will permanently delete your account and all your data. This cannot be undone.");
    if (!confirmed) return;

    const response = await fetch("/api/settings/delete-account", { method: "POST" });
    const data = await response.json();

    if (data.success) {
        window.location.href = "../index.html";
    } else {
        alert("Something went wrong. Please try again.");
    }
});
