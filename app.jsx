import React, { useState, useEffect } from "react";

function App() {
  const images = [
    "/images/image1.svg",
    "/images/image2.svg",
    "/images/image3.svg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  function nextImage() {
    setCurrentIndex((currentIndex + 1) % images.length);
  }

  function previousImage() {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="container">
      <h1>Image Carousel</h1>
      <div className="carousel">
        <img src={images[currentIndex]} alt={"Slide " + (currentIndex + 1)} />
        <div className="controls">
          <button onClick={previousImage}>Previous</button>
          <span>{currentIndex + 1} / {images.length}</span>
          <button onClick={nextImage}>Next</button>
        </div>
      </div>
    </div>
  );
}

export default App;