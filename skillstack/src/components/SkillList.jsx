// src/components/SkillList.jsx
import React from "react";

function SkillList({ skills }) {
  return (
    <section className="panel">
      <h2>My Learning Goals</h2>

      {skills.length === 0 ? (
        <p style={{ color: "#a0aec0", fontSize: "0.9rem" }}>
          No goals added yet. Use the form above to get started.
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Resource Type</th>
              <th>Platform</th>
              <th>Status</th>
              <th>Hours</th>
              <th>Difficulty</th>
              <th>Notes</th>
            </tr>
          </thead>

          <tbody>
            {skills.map((goal) => (
              <tr key={goal.id}>
                <td>{goal.skillName}</td>
                <td>{goal.resourceType}</td>
                <td>{goal.platform || "-"}</td>
                <td>{goal.status}</td>
                <td>{goal.hours}</td>
                <td>{goal.difficulty}</td>
                <td>{goal.notes || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default SkillList;
