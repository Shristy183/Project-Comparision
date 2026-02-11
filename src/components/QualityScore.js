import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import './QualityScore.css';

const QualityScore = ({ score, label }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return <CheckCircle className="score-icon" />;
    if (score >= 60) return <AlertCircle className="score-icon" />;
    return <XCircle className="score-icon" />;
  };

  return (
    <div className="quality-score">
      <div className="score-header">
        {getScoreIcon(score)}
        <span className="score-label">{label}</span>
      </div>
      <div className="score-bar-container">
        <div 
          className="score-bar"
          style={{ 
            width: `${score}%`,
            backgroundColor: getScoreColor(score)
          }}
        />
      </div>
      <div className="score-value" style={{ color: getScoreColor(score) }}>
        {score.toFixed(1)}%
      </div>
    </div>
  );
};

export default QualityScore;
