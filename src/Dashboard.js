// src/Dashboard.js
import React from "react";

function Progress({ percentage }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <p>Progress: {percentage}%</p>
      <div style={{ width: "100%", background: "#eee", borderRadius: "4px" }}>
        <div
          style={{
            width: `${percentage}%`,
            background: "green",
            height: "8px",
            borderRadius: "4px",
          }}
        ></div>
      </div>
    </div>
  );
}

function Course({ name, progress }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <h3>{name}</h3>
      <Progress percentage={progress} />
    </div>
  );
}

export default function Dashboard({ student, courses }) {
  return (
    <div style={{ fontFamily: "Arial", lineHeight: "1.6", padding: "20px" }}>
      <h2>Welcome, {student} 👋</h2>
      {courses.map((c, i) => (
        <Course key={i} name={c.name} progress={c.progress} />
      ))}
    </div>
  );
}
