import { useState,useEffect } from 'react'
import React from 'react'
import './App.css'
import { shuffleDeck } from './Utils/shuffleDeck.js';
import GameBoard from './Components/GameBoard.jsx';
import image1 from './assets/image1.png';
import image2 from './assets/image2.png';
import image3 from './assets/image3.png';
import image4 from './assets/image4.png';
import image5 from './assets/image5.png';
import image6 from './assets/image6.png';

function App() {
  const [cards, setCards] = useState([]);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  
  const imageList = [
  { src: image1 },
  { src: image2 },
  { src: image3 },
  { src: image4 },
  { src: image5 },
  { src: image6 },
];


  const shuffleCards = () => {
    const shuffled = shuffleDeck(imageList);
    console.log("🔁 Shuffled deck:", shuffled);
    setCards(shuffled);
    setChoiceOne(null);
    setChoiceTwo(null);
  };

  const handleChoice = (card) => {
  if (!choiceOne) {
    setChoiceOne(card);
    setTimeout(() => setChoiceOne(null), 2000);
  } else if (!choiceTwo && card.id !== choiceOne.id) {
    // only set if it's not the same card
    setChoiceTwo(card);
  }
};
  useEffect(() => {
  if (choiceOne && choiceTwo) {
    setDisabled(true);

    if (choiceOne.src === choiceTwo.src) {
      setCards(prev =>
        prev.map(card =>
          card.src === choiceOne.src ? { ...card, matched: true } : card
        )
      );
    }

    setTimeout(() => resetTurn(), 1000);
  }
}, [choiceOne, choiceTwo]);

const resetTurn = () => {
  setChoiceOne(null);
  setChoiceTwo(null);
  setDisabled(false);
};

  return (
    <div className="App p-8 text-center">
      <h1 className="text-2xl font-bold mb-4">🧠 Memory Game</h1>
      <button
      className="mb-6 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
      onClick={shuffleCards}
      >
      New Game
      </button>
      <GameBoard
        cards={cards}
        handleChoice={handleChoice}
        flippedCards={[choiceOne, choiceTwo]}
        disabled={disabled}
      />
    </div>
  )
}

export default App
