// src/pages/ProgressionPage.jsx
import React from 'react';
import PlanningSkeleton from '../components/PlanningSkeleton';

export default function ProgressionPage() {
  // Génère un tableau [1,2,...,10]
  const escadrons = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="container my-4">
      {escadrons.map((num) => (
        <div key={num} className="mb-5">
          <h2 className="mb-3">{num}° ESCADRON</h2>
          <PlanningSkeleton />
        </div>
      ))}
    </div>
  );
}
