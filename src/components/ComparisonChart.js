import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './ComparisonChart.css';

const ComparisonChart = ({ data, title, label1, label2 }) => {
  const chartData = [
    {
      name: 'Comparison',
      [label1]: data.crossref,
      [label2]: data.openalex
    }
  ];

  return (
    <div className="comparison-chart-container">
      <h3 className="chart-title">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={label1} fill="#2563eb" name={label1} />
          <Bar dataKey={label2} fill="#0d9488" name={label2} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;
