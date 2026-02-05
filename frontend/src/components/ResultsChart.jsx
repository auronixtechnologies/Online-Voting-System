import React from 'react';

function ResultsChart({ results }) {
  return (
    <div className="results-container">
      <h3 className="mb-4">Voting Results</h3>
      
      {results.options?.map((option) => (
        <div key={option.id} className="result-item">
          <div className="result-label">
            <span>{option.text}</span>
            <span className="result-percentage">{option.percentage.toFixed(1)}%</span>
          </div>
          <div className="progress" style={{ height: '30px' }}>
            <div
              className="progress-bar bg-success"
              role="progressbar"
              style={{ width: `${option.percentage}%` }}
              aria-valuenow={option.percentage}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              {option.votes} votes
            </div>
          </div>
        </div>
      ))}
      
      <div className="mt-4 p-3 bg-light rounded">
        <strong>Total Votes: {results.total_votes}</strong>
      </div>
    </div>
  );
}

export default ResultsChart;
