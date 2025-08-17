import React from 'react';
import './Card.css';
import { Link } from 'react-router-dom'; // Import Link

// ... imports
const Card = ({ id, name, url, description, imageURL }) => {
  return (
    <div className="Card">
      <Link to={`/view/${id}`} className="card-link">
        {imageURL && <img src={imageURL} alt={`${name}'s avatar`} className="card-image"/>}
        <h2 className="name">{name}</h2>
        <p className="description">{description}</p>
      </Link>
      <div className="card-buttons">
        {/* ... buttons ... */}
      </div>
    </div>
  );
};
// ... export
export default Card;