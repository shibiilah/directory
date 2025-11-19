import React, { useMemo } from "react";
import StudentCard from "./components/StudentCard";

const activeStudents = [
  {
    name: "Aisha Khan",
    rollNumber: "FS101",
    course: "Full Stack Development",
    email: "aisha.khan@example.com",
    skills: ["JavaScript", "React", "Node.js"],
    isActive: true
  },
  {
    name: "Rahul Mehta",
    rollNumber: "FS102",
    course: "Full Stack Development",
    email: "rahul.mehta@example.com",
    skills: ["HTML", "CSS", "JavaScript"],
    isActive: true
  },
  {
    name: "Priya Sharma",
    rollNumber: "FS103",
    course: "Full Stack Development",
    email: "priya.sharma@example.com",
    skills: ["React", "Tailwind", "Git"],
    isActive: true
  },
  {
    name: "Vikram Singh",
    rollNumber: "FS104",
    course: "Full Stack Development",
    email: "vikram.singh@example.com",
    skills: ["Node.js", "Express", "MongoDB"],
    isActive: true
  }
];

const alumni = [
  {
    name: "Neha Gupta",
    rollNumber: "FS201",
    course: "Full Stack Development",
    email: "neha.gupta@example.com",
    skills: ["JavaScript", "React"],
    isActive: false
  },
  {
    name: "Soham Desai",
    rollNumber: "FS202",
    course: "Full Stack Development",
    email: "soham.desai@example.com",
    skills: ["Python", "Django", "Git"],
    isActive: false
  },
  {
    name: "Kavya Rao",
    rollNumber: "FS203",
    course: "Full Stack Development",
    email: "kavya.rao@example.com",
    skills: ["HTML", "CSS"],
    isActive: false
  }
];

export default function App() {
  const allStudents = [...activeStudents, ...alumni];

  // Statistics (memoized)
  const stats = useMemo(() => {
    const total = allStudents.length;
    const activeCount = allStudents.filter(s => s.isActive).length;
    const alumniCount = total - activeCount;

    // Compute most common skill
    const skillFreq = {};
    allStudents.forEach((s) => {
      (s.skills || []).forEach((skill) => {
        const key = skill.trim();
        if (!key) return;
        skillFreq[key] = (skillFreq[key] || 0) + 1;
      });
    });

    // find top skill
    let mostCommonSkill = "N/A";
    let maxCount = 0;
    Object.entries(skillFreq).forEach(([skill, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostCommonSkill = skill;
      }
    });

    return { total, activeCount, alumniCount, mostCommonSkill };
  }, [allStudents]);

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="statistics">
        <h2>Directory Statistics</h2>
        <div className="stat-grid">
          <div className="stat">
            <div className="stat-num">{stats.total}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat">
            <div className="stat-num">{stats.activeCount}</div>
            <div className="stat-label">Active Students</div>
          </div>
          <div className="stat">
            <div className="stat-num">{stats.alumniCount}</div>
            <div className="stat-label">Alumni</div>
          </div>
          <div className="stat">
            <div className="stat-num">{stats.mostCommonSkill}</div>
            <div className="stat-label">Most Common Skill</div>
          </div>
        </div>
      </section>

      <main>
        <section className="group">
          <h2>Active Students</h2>
          <div className="student-list">
            {activeStudents.map((student) => (
              <StudentCard
                key={student.rollNumber}
                {...student}
              />
            ))}
          </div>
        </section>

        <section className="group">
          <h2>Alumni</h2>
          <div className="student-list">
            {alumni.map((student) => (
              <StudentCard
                key={student.rollNumber}
                {...student}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>Institute: Full Stack Academy</div>
        <div>Contact: admin@fstack.academy</div>
        <div>© 2025 Student Portal</div>
      </footer>
    </div>
  );
}
