import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2 } from 'lucide-react';

const ToyCard = ({ toy, onDelete }) => {
  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img 
          src={toy.imageUrl || 'https://via.placeholder.com/800x600?text=No+Image'} 
          alt={toy.name} 
          className="card-img"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/800x600?text=Image+Error';
          }}
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{toy.name}</h3>
        <p className="card-desc">{toy.description}</p>
        <div className="card-footer">
          <span className="card-price">${Number(toy.price).toFixed(2)}</span>
          <div className="card-actions">
            <Link to={`/edit/${toy.id}`} className="icon-btn" title="Edit">
              <Edit2 size={18} />
            </Link>
            <button 
              className="icon-btn danger" 
              onClick={() => onDelete(toy.id)}
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
