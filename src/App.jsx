import React, { useState } from "react";
import "./App.css";

const quotes = [
  "Believe in yourself!",
  "Every day is a new beginning.",
  "Success comes to those who work hard.",
  "Never give up.",
  "Stay positive and happy!"
];

const App = () => {
  const [quote, setQuote] = useState(quotes[0]);

  const newQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
    <div className="quote-box">
      <h2>Quote Generator</h2>
      <p>"{quote}"</p>
      <button onClick={newQuote}>New Quote</button>
    </div>
  );
};

export default App;
