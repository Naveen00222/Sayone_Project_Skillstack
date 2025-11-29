// src/components/SkillForm.jsx
import React, { useState } from "react";

const initialFormState = {
  skillName: "",
  resourceType: "",
  platform: "",
  status: "",
  hours: "",
  difficulty: "",
  notes: "",
};

function SkillForm({ onAddSkill }) {
  const [form, setForm] = useState(initialFormState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // very basic validation
    if (!form.skillName.trim() || !form.resourceType || !form.status) {
      alert("Please fill Skill Name, Resource Type and Progress status.");
      return;
    }

    const newSkill = {
      skillName: form.skillName.trim(),
      resourceType: form.resourceType,
      platform: form.platform.trim(),
      status: form.status,
      hours: form.hours ? Number(form.hours) : 0,
      difficulty: form.difficulty ? Number(form.difficulty) : 0,
      notes: form.notes.trim(),
    };

    onAddSkill(newSkill);
    setForm(initialFormState); // clear form
  };

  return (
    <section className="panel">
      <h2>Add Learning Goal</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="skillName">Skill Name</label>
            <input
              type="text"
              id="skillName"
              name="skillName"
              value={form.skillName}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="resourceType">Resource Type</label>
            <select
              id="resourceType"
              name="resourceType"
              value={form.resourceType}
              onChange={handleChange}
            >
              <option value="">Select type</option>
              <option value="video">Video</option>
              <option value="course">Course</option>
              <option value="article">Article</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="platform">Platform</label>
            <input
              type="text"
              id="platform"
              name="platform"
              placeholder="Udemy, YouTube, Coursera..."
              value={form.platform}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="status">Progress</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="">Select status</option>
              <option value="not-started">Not started</option>
              <option value="started">Started</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="hours">Hours Spent</label>
            <input
              type="number"
              id="hours"
              name="hours"
              min="0"
              step="0.5"
              value={form.hours}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="difficulty">Difficulty Rating (1–5)</label>
            <input
              type="number"
              id="difficulty"
              name="difficulty"
              min="1"
              max="5"
              value={form.difficulty}
              onChange={handleChange}
            />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              value={form.notes}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit">Add Goal</button>
        </div>
      </form>
    </section>
  );
}

export default SkillForm;
