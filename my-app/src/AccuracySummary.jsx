import React from 'react';

function AccuracySummary({ predictions }) {
  const total = predictions.length;
  const correct = predictions.filter(p => p.corrected === p.actual).length;
  const accuracy = ((correct / total) * 100).toFixed(2);

  return (
    <div className="summary">
      <h2>Accuracy Summary</h2>
      <p>{correct} out of {total} predictions were correct.</p>
      <p>Accuracy: {accuracy}%</p>
    </div>
  );
}

export default AccuracySummary;