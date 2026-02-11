import React from 'react';
import { Lightbulb, Database, Target } from 'lucide-react';
import './DecisionInsights.css';

const DecisionInsights = ({ crossrefData, openalexData }) => {
  const getRecommendations = () => {
    const recommendations = [];

    // Citation count comparison
    if (crossrefData.citationStats.averageCitations > openalexData.citationStats.averageCitations) {
      recommendations.push({
        type: 'citation',
        database: 'Crossref',
        reason: 'Higher average citation counts',
        useCase: 'Best for citation analysis and impact measurement'
      });
    } else {
      recommendations.push({
        type: 'citation',
        database: 'OpenAlex',
        reason: 'Higher average citation counts',
        useCase: 'Best for citation analysis and impact measurement'
      });
    }

    // Quality comparison
    if (crossrefData.quality.completeness > openalexData.quality.completeness) {
      recommendations.push({
        type: 'quality',
        database: 'Crossref',
        reason: 'Better metadata completeness',
        useCase: 'Best for comprehensive metadata requirements'
      });
    } else {
      recommendations.push({
        type: 'quality',
        database: 'OpenAlex',
        reason: 'Better metadata completeness',
        useCase: 'Best for comprehensive metadata requirements'
      });
    }

    // Abstract availability
    if (crossrefData.quality.hasAbstract > openalexData.quality.hasAbstract) {
      recommendations.push({
        type: 'abstract',
        database: 'Crossref',
        reason: 'More abstracts available',
        useCase: 'Best for content analysis and NLP tasks'
      });
    } else {
      recommendations.push({
        type: 'abstract',
        database: 'OpenAlex',
        reason: 'More abstracts available',
        useCase: 'Best for content analysis and NLP tasks'
      });
    }

    return recommendations;
  };

  const recommendations = getRecommendations();

  return (
    <div className="decision-insights">
      <div className="insights-header">
        <Lightbulb className="insights-icon" />
        <h2>Decision Insights</h2>
      </div>
      <div className="recommendations-grid">
        {recommendations.map((rec, index) => (
          <div key={index} className="recommendation-card">
            <div className="recommendation-header">
              <Database className="rec-icon" />
              <span className="rec-database">{rec.database}</span>
            </div>
            <div className="rec-reason">{rec.reason}</div>
            <div className="rec-use-case">
              <Target className="use-case-icon" />
              <span>{rec.useCase}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="general-guidance">
        <h3>General Guidance</h3>
        <div className="guidance-items">
          <div className="guidance-item">
            <strong>Crossref:</strong> Excellent for DOI-based lookups, publisher metadata, and 
            established publication records. Best suited for traditional academic publishing workflows.
          </div>
          <div className="guidance-item">
            <strong>OpenAlex:</strong> Great for open access research, modern citation networks, 
            and comprehensive author information. Best for open science initiatives and 
            interdisciplinary research.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionInsights;
