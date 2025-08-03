import React from 'react';
import Card from './Card';
import './Card.css'

const GameBoard = ({ cards, handleChoice, flippedCards, disabled }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 max-w-[600px] mx-auto">
      {cards.map((card, index) => (
        <div key={index} className="w-[120px] h-[120px]">
          <Card
            card={card}
            handleChoice={handleChoice}
            flipped={flippedCards.includes(card) || card.matched}
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
};

export default GameBoard;

