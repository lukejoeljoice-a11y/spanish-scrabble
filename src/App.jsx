import React, { useState } from 'react';

const BOARD_SIZE = 15;
const RACK_SIZE = 7;
const SPANISH_WORDS_SAMPLE = new Set(['gato','perro','sol','luna','agua','casa','rojo','verde','azul','hola','adios']);
const MINI_DICTIONARY = {
  gato: 'cat',
  perro: 'dog',
  sol: 'sun',
  luna: 'moon',
  agua: 'water',
  casa: 'house',
  rojo: 'red',
  verde: 'green',
  azul: 'blue',
  hola: 'hello',
  adios: 'goodbye'
};

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function getRandomLetter() {
  const i = Math.floor(Math.random() * LETTERS.length);
  return LETTERS[i];
}

export default function App() {
  const [board, setBoard] = useState(Array(BOARD_SIZE).fill(null).map(()=>Array(BOARD_SIZE).fill(null)));
  const [rack, setRack] = useState(Array(RACK_SIZE).fill(null).map(getRandomLetter));
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [translation, setTranslation] = useState(null);

  function handleRackClick(letter, index) {
    setSelectedLetter({letter, index});
  }

  function handleBoardClick(r,c) {
    if (selectedLetter && !board[r][c]) {
      const newBoard = board.map(row=>row.slice());
      newBoard[r][c] = selectedLetter.letter;
      setBoard(newBoard);

      const newRack = rack.slice();
      newRack[selectedLetter.index] = null;
      setRack(newRack);
      setSelectedLetter(null);
    }
  }

  function confirmTurn() {
    const words = extractWords(board);
    const validWords = words.filter(w=>SPANISH_WORDS_SAMPLE.has(w.toLowerCase()));
    if (validWords.length > 0) {
      const word = validWords[validWords.length - 1];
      setTranslation(MINI_DICTIONARY[word.toLowerCase()] || '(no translation)');
      refillRack();
    } else {
      alert('No valid Spanish word found. Try again.');
    }
  }

  function refillRack() {
    setRack(rack.map(l=>l || getRandomLetter()));
  }

  function extractWords(b) {
    const words = [];
    for (let r=0;r<BOARD_SIZE;r++){
      let current='';
      for (let c=0;c<BOARD_SIZE;c++){
        if(b[r][c]) current+=b[r][c];
        else { if(current.length>1) words.push(current); current=''; }
      }
      if(current.length>1) words.push(current);
    }
    for (let c=0;c<BOARD_SIZE;c++){
      let current='';
      for (let r=0;r<BOARD_SIZE;r++){
        if(b[r][c]) current+=b[r][c];
        else { if(current.length>1) words.push(current); current=''; }
      }
      if(current.length>1) words.push(current);
    }
    return words;
  }

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">🇪🇸 Spanish Scrabble</h1>
      <div className="grid grid-cols-15 gap-0.5 bg-gray-400">
        {board.map((row, r)=>
          row.map((cell, c)=>(
            <div key={r+'-'+c}
              onClick={()=>handleBoardClick(r,c)}
              className="w-8 h-8 flex items-center justify-center bg-white text-lg cursor-pointer select-none">
              {cell}
            </div>
          ))
        )}
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        {rack.map((l, i)=>(
          <button key={i}
            onClick={()=>l && handleRackClick(l,i)}
            className={`w-10 h-10 text-lg font-bold border rounded ${selectedLetter?.index===i ? 'bg-yellow-300':'bg-white'}`}>
            {l || ''}
          </button>
        ))}
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        <button onClick={confirmTurn} className="bg-green-500 text-white px-4 py-2 rounded">Confirm Turn</button>
      </div>

      {translation && (
        <div className="mt-4 text-center text-xl">
          Translation: <strong>{translation}</strong>
        </div>
      )}
    </div>
  );
}
