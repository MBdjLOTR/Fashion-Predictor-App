import React, { useEffect, useState } from 'react';
import PredictionCard from './PredictionCard';
import AccuracySummary from './AccuracySummary';

function App() {
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const rawData = [
      { image: 'dress1.jpg', predicted: 'Skirt', actual: 'Dress' },
      { image: 'shirt1.jpg', predicted: 'T-Shirt', actual: 'Shirt' },
      { image: 'pants1.jpg', predicted: 'Shorts', actual: 'Pants' },
      { image: 'jacket1.jpg', predicted: 'Coat', actual: 'Jacket' }
    ];

    Promise.all(rawData.map(item =>
      fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ predicted: item.predicted })
      })
        .then(res => res.json())
        .then(data => ({
          ...item,
          corrected: data.corrected || item.predicted
        }))
    )).then(setPredictions);
  }, []);

  return (
    <div>
      <h1>Fashion Prediction Evaluator</h1>
      {predictions.map((p, i) => (
        <PredictionCard key={i} {...p} />
      ))}
      <AccuracySummary predictions={predictions} />
    </div>
  );
}

export default App;