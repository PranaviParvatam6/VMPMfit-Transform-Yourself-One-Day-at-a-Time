// signup.js — now connected to the real Flask backend.

document.getElementById("signupForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const errorMsg = document.getElementById("errorMsg");
    errorMsg.textContent = "";

    if (!fullName || !email || !password) {
        errorMsg.textContent = "All fields are required.";
        return;
    }
    if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters.";
        return;
    }
    if (password !== confirmPassword) {
        errorMsg.textContent = "Passwords do not match.";
        return;
    }

    try {
        const response = await fetch("/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fullName, email, password }),
        });
        const data = await response.json();

        if (data.success) {
            window.location.href = "login.html";
        } else {
            errorMsg.textContent = data.message;
        }
    } catch (err) {
        errorMsg.textContent = "Something went wrong. Please try again.";
        console.error(err);
    }
});
