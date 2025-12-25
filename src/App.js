import React, { useState, useEffect } from 'react';
import './App.css';
import ScoreChart from './ScoreChart';
import studentData from './data.json'; // Importing the JSON data source 

function App() {
  const [data, setData] = useState(null);

  // Simulate fetching data
  useEffect(() => {
    setData(studentData);
  }, []);

  // Feedback Logic [cite: 41, 46-51]
  const getFeedback = (score) => {
    if (score >= 8) return "Excellent performance with strong control.";
    if (score >= 6) return "Good performance with minor inaccuracies.";
    return "Needs improvement.";
  };

  // Color coding for visual clarity
  const getScoreColor = (score) => {
    if (score >= 8) return "#4caf50"; // Green
    if (score >= 6) return "#ff9800"; // Orange
    return "#f44336"; // Red
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="report-container">
      <header className="header">
        <h1>Student Speaking Assessment</h1>
        <p>Student: {data.studentName}</p>
      </header>

      <div className="content-grid">
        {/* Left Side: Scores */}
        <div className="card score-card">
          <h2>Overall Score</h2>
          <div className="overall-circle" style={{ borderColor: getScoreColor(data.overallScore) }}>
            <span className="score-text">{data.overallScore}</span>
            <span className="total-text">/ 9</span>
          </div>
          <p className="feedback-text">"{getFeedback(data.overallScore)}"</p>
        </div>

        {/* Right Side: Chart & Breakdown */}
        <div className="card chart-card">
          <h3>Skill Breakdown</h3>
          <ScoreChart data={data.skills} />
          
          <div className="skills-list">
            {Object.entries(data.skills).map(([skill, score]) => (
              <div key={skill} className="skill-item">
                <span className="skill-name">{skill.charAt(0).toUpperCase() + skill.slice(1)}</span>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: `${(score / 9) * 100}%`,
                      backgroundColor: getScoreColor(score) 
                    }}
                  ></div>
                </div>
                <span className="skill-score">{score}/9</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;