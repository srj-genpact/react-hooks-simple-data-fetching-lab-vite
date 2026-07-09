import React, { useState, useEffect } from 'react';

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDogImage = () => {
    setIsLoading(true);
    fetch('https://dog.ceo/api/breeds/image/random')
      .then((response) => response.json())
      .then((data) => {
        setDogImage(data.message);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching the dog image:", error);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Random Dog Generator</h1>
      {isLoading && <p>Loading...</p>}
      {dogImage && !isLoading && (
        <div style={{ margin: '20px 0' }}>
          <img 
            src={dogImage} 
            alt="A Random Dog" 
            style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }} 
          />
        </div>
      )}
      <div>
        <button 
          onClick={fetchDogImage} 
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px', 
            cursor: 'pointer', 
            borderRadius: '5px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          Get New Dog
        </button>
      </div>
    </div>
  );
}

export default App;
