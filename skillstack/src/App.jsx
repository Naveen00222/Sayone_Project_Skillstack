// src/App.jsx
import React, { useState, useEffect } from "react";
import SkillForm from "./components/SkillForm";
import SkillList from "./components/SkillList";
import Dashboard from "./components/Dashboard";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---- load existing skills from backend on first render ----
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${API_URL}/skills`);
        if (!res.ok) {
          throw new Error("Failed to fetch skills");
        }
        const data = await res.json();
        setSkills(data);
      } catch (err) {
        console.error(err);
        alert("Could not load skills from server");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // ---- add a skill: send to backend, then update state ----
  const addSkill = async (skillData) => {
    try {
      const res = await fetch(`${API_URL}/skills`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(skillData),
      });

      if (!res.ok) {
        throw new Error("Failed to save skill");
      }

      const savedSkill = await res.json();
      setSkills((prev) => [...prev, savedSkill]);
    } catch (err) {
      console.error(err);
      alert("Could not save skill to server");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>SkillStack</h1>
        <p>
          A personal skill-building tracker for courses, tutorials, and
          certifications.
        </p>
      </header>

      <main className="app-main">
        <SkillForm onAddSkill={addSkill} />

        <div className="section-divider" />

        {loading ? (
          <p style={{ color: "#a0aec0", fontSize: "0.9rem" }}>
            Loading skills...
          </p>
        ) : (
          <>
            <SkillList skills={skills} />

            <div className="section-divider" />

            <Dashboard skills={skills} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
