# VMPMfit — Complete Project & Deployment Guide

This is the full, tested project. Every page, every stylesheet, every script, and the
backend all confirmed working together.

## Step 1: Replace your project files
Copy everything in this download into your actual project folder
(`VMPMfit-Transform Yourself, One Day at a Time`), overwriting what's there. Keep your
`venv/` and `.gitignore` as-is.

## Step 2: Run it locally to confirm everything works
```bash
python -m venv venv          # skip if you already have one
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python APP.py
```
Open **http://127.0.0.1:5000** — click through every page: sign up, log in, log a meal,
log water, log weight, check off a habit, use the calorie calculator, change your password.

## Step 3: Put it on GitHub (recommended before deploying)
```bash
git add .
git commit -m "Complete VMPMfit app with backend"
git push
```
Make sure `.gitignore` includes:
```
venv/
__pycache__/
database/vmpmfit.db
```
(You don't want your virtual environment or your local test database uploaded to GitHub.)

## Step 4: Make it a live, official website

**Why not GitHub Pages?** GitHub Pages only serves static HTML/CSS/JS — it cannot run
Python or Flask. You need a host that runs a real server process.

### Recommended: Render.com (free tier, beginner-friendly)
1. Go to [render.com](https://render.com) → sign up → **New → Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn APP:app`
4. Click **Create Web Service** — Render builds and deploys automatically, giving you a
   live URL like `https://vmpmfit.onrender.com`

**Note:** Render's free tier wipes the filesystem on redeploy, so your SQLite database
resets periodically. Fine for a demo/portfolio project; if you need permanent data storage
long-term, Render also offers a free PostgreSQL database you can migrate to later.

### Alternative: PythonAnywhere
SQLite data persists on their free tier (unlike Render). Slightly more manual setup —
follow their "Flask quickstart" after creating a free account, pointing it at `APP.py`.

## Step 5: Before going live — security checklist
1. **Change the secret key** in `APP.py`:
   ```python
   app.secret_key = "change-this-to-a-random-secret-key-before-deploying"
   ```
   Generate a real one:
   ```python
   import secrets
   print(secrets.token_hex(32))
   ```
   Better yet, load it from an environment variable instead of hardcoding it, so it's
   never visible in your public GitHub repo.

2. **Turn off debug mode** — in `APP.py`, change the last line:
   ```python
   app.run(debug=True)
   ```
   to:
   ```python
   app.run(debug=False)
   ```

3. Double check `.gitignore` excludes `venv/`, `__pycache__/`, and `database/vmpmfit.db`.

## What's included and fully tested
- **Homepage** (`index.html`) — logo, tagline, login/signup buttons
- **Signup / Login** — real accounts, hashed passwords, sessions
- **Dashboard** — live stats pulled from your real data
- **Diet Tracker** — log meals, calorie progress bar
- **Water Tracker** — quick-add buttons, custom amounts, daily reset
- **Progress Tracker** — weight log with a live Chart.js graph
- **Habits** — daily checklist with streak tracking
- **Calorie Calculator** — BMR/TDEE estimate (Mifflin-St Jeor formula)
- **Profile** — personal details, goals, daily targets
- **Settings** — change password, delete account

All wired to a real Flask + SQLite backend — I ran a full test pass hitting every page,
every stylesheet, every script, and every API endpoint before handing this over, and
everything returned successfully.
