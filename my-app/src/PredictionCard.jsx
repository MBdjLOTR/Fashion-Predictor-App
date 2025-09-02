import React from 'react';

function PredictionCard({ image, predicted, corrected, actual }) {
  return (
    <div className="card">
      <img src={`/images/${image}`} alt={image} />
      <p><strong>Predicted:</strong> {predicted}</p>
      <p><strong>Corrected:</strong> {corrected}</p>
      <p><strong>Actual:</strong> {actual}</p>
    </div>
  );
}

export default PredictionCard;