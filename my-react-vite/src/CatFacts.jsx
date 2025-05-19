import { useState, useEffect } from 'react';

function CatFacts() {
  const [fact, setFact] = useState('');

  useEffect(() => {
    fetch('https://catfact.ninja/fact')
      .then(response => response.json())
      .then(data => setFact(data.fact))
      .catch(error => console.error('Error fetching fact:', error));
  }, []);

  return (
    <div>
      <h2>Random Cat Fact</h2>
      <p>{fact || 'Loading...'}</p>
    </div>
  );
}

export default CatFacts;