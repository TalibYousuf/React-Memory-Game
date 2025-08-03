import React from 'react'
import './Card.css';

const Card = ({ card, handleChoice, flipped, disabled }) => {
  const handleClick = () => {
    if (!disabled && !flipped) {
      handleChoice(card);
    }
  };

  return (
    <div className="card" onClick={handleClick}>
      <div className={`inner ${flipped ? 'flipped' : ''}`}>
        <img src={card.src} alt="front" className="front" />
        <div className="back" />
      </div>
    </div>
  );
};

export default Card;