import React from "react";

/**
 * Props:
 *  - name
 *  - rollNumber
 *  - course
 *  - email
 *  - skills (array)
 *  - isActive (boolean)
 */
export default function StudentCard({ name, rollNumber, course, email, skills = [], isActive }) {
  return (
    <div className="student-card">
      <div className="student-card-header">
        <h3 className="student-name">{name}</h3>
        <span className={`status-badge ${isActive ? "active" : "inactive"}`}>
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="student-info">
        <p><strong>Roll:</strong> {rollNumber}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>
      </div>

      <div className="skills">
        {skills && skills.length > 0 ? (
          skills.map((skill, idx) => (
            <span className="skill-badge" key={`${rollNumber}-skill-${idx}`}>
              {skill}
            </span>
          ))
        ) : (
          <span className="skill-empty">No skills listed</span>
        )}
      </div>
    </div>
  );
}
