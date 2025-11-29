# SkillStack – Personal Skill-Building Tracker

SkillStack is a simple full-stack application to track personal learning goals across courses, videos, and articles.  
It allows users to add learning goals, track progress, log effort, and view a summary dashboard.

## 1. Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Python, FastAPI
- **Database:** SQLite (via SQLAlchemy)
- **API Format:** JSON over HTTP

This satisfies the requirement: ReactJS frontend, Python backend, SQLite/PostgreSQL database. :contentReference[oaicite:1]{index=1}  

---

## 2. Features Implemented

Based on the task specification:

- **Add learning goals**
  - Skill name
  - Resource type (video, course, article)
  - Platform (Udemy, YouTube, Coursera, etc.)

- **Track progress**
  - Status values: _not-started_, _started_, _in-progress_, _completed_

- **Mark additional attributes**
  - Hours spent
  - Difficulty rating (1–5)
  - Free-text notes

- **Dashboard**
  - Total number of skills
  - Count of completed, in-progress, started, and not-started skills
  - Category-wise breakdown by platform (Udemy, YouTube, Coursera, etc.)

_No optional AI or extra features were added, to strictly match the required scope within the given time._

---

## 3. Project Structure

```text
SAYONE PROJECT/
├─ skillstack/            # React frontend (Vite)
│  ├─ src/
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ components/
│  │     ├─ SkillForm.jsx
│  │     ├─ SkillList.jsx
│  │     └─ Dashboard.jsx
│  └─ ...
└─ backend/               # FastAPI backend
   ├─ main.py
   ├─ database.py
   ├─ models.py
   ├─ schemas.py
   └─ crud.py
