
import React from 'react';

// Receiving data via props
const ImageCard = ({ image, title, description }) => {
  return (
    <div className="image-card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ImageCard;