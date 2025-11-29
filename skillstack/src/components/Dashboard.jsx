// src/components/Dashboard.jsx
import React from "react";

function Dashboard({ skills }) {
  // ---- Summary metrics ----
  const totalSkills = skills.length;

  const completedSkills = skills.filter(
    (s) => s.status === "completed"
  ).length;

  const inProgressSkills = skills.filter(
    (s) => s.status === "in-progress"
  ).length;

  const startedSkills = skills.filter(
    (s) => s.status === "started"
  ).length;

  const notStartedSkills = skills.filter(
    (s) => s.status === "not-started"
  ).length;

  // ---- Category-wise breakdown (by platform) ----
  const platformCounts = skills.reduce((acc, skill) => {
    const key = skill.platform?.trim() || "Other";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const breakdown = Object.entries(platformCounts).map(
    ([label, count]) => ({ label, count })
  );

  return (
    <section className="panel">
      <h2>Dashboard</h2>

      {skills.length === 0 ? (
        <p style={{ color: "#a0aec0", fontSize: "0.9rem" }}>
          No data yet. Add a few learning goals to see your stats.
        </p>
      ) : (
        <>
          {/* Top summary metrics */}
          <div className="dashboard-metrics">
            <span>
              Total Skills: <strong>{totalSkills}</strong>
            </span>
            <span>
              Completed: <strong>{completedSkills}</strong>
            </span>
            <span>
              In progress: <strong>{inProgressSkills}</strong>
            </span>
            <span>
              Started: <strong>{startedSkills}</strong>
            </span>
            <span>
              Not started: <strong>{notStartedSkills}</strong>
            </span>
          </div>

          {/* Category-wise breakdown */}
          <div>
            <h3>Category-wise Breakdown (by Platform)</h3>
            {breakdown.length === 0 ? (
              <p style={{ color: "#a0aec0", fontSize: "0.9rem" }}>
                No platforms recorded yet.
              </p>
            ) : (
              <ul className="dashboard-list">
                {breakdown.map((item) => (
                  <li key={item.label}>
                    {item.label}: {item.count}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
