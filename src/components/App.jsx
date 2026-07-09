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
        console.error('Error fetching the dog image:', error);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Paws & Tails</h1>
      <p className="subtitle">Discover adorable random dogs from the Dog CEO API</p>
      
      <div className="card">
        <div className="image-container">
          {isLoading ? (
            <div className="loading-box">
              <div className="spinner"></div>
              <p className="loading-text">Loading...</p>
            </div>
          ) : (
            dogImage && <img src={dogImage} alt="A Random Dog" className="dog-image" />
          )}
        </div>

        <button 
          onClick={fetchDogImage} 
          disabled={isLoading}
          className="action-button"
        >
          {isLoading ? 'Fetching...' : 'Show Me Another! 🐾'}
        </button>
      </div>
    </div>
  );
}

export default App;
