import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './MetricCard.css';

const MetricCard = ({ title, value, comparison, format = 'number', trend, dataDb }) => {
  const formatValue = (val) => {
    if (format === 'percentage') {
      return `${val.toFixed(1)}%`;
    }
    if (format === 'currency') {
      return `$${val.toLocaleString()}`;
    }
    return val.toLocaleString();
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="trend-icon up" />;
    if (trend === 'down') return <TrendingDown className="trend-icon down" />;
    return <Minus className="trend-icon neutral" />;
  };

  return (
    <div className="metric-card" data-db={dataDb}>
      <div className="metric-header">
        <h3 className="metric-title">{title}</h3>
        {trend && getTrendIcon()}
      </div>
      <div className="metric-value">{formatValue(value)}</div>
      {comparison && (
        <div className="metric-comparison">
          <span className={`comparison-text ${comparison.type}`}>
            {comparison.text}
          </span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;
