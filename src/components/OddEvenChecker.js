//oddEvenChecher//
import React, { useState } from 'react';

function OddEvenChecker() {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState('');

  const handleInputChange = (event) => {
    setNumber(event.target.value);
    setResult(''); // Clear previous result when input changes
  };

  const checkOddEven = () => {
    const num = parseInt(number);

    if (isNaN(num)) {
      setResult('Please enter a valid number.');
    } else if (num % 2 === 0) {
      setResult(`The number ${num} is even.`);
    } else {
      setResult(`The number ${num} is odd.`);
    }
  };

  return (
    <div>
      <h1>Odd or Even Checker</h1>
      <input
        type="text"
        value={number}
        onChange={handleInputChange}
        placeholder="Enter a number"
      />
      <button onClick={checkOddEven}>Check</button>
      {result && <p>{result}</p>}
    </div>
  );
}

export default OddEvenChecker;