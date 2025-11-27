import React, { useState } from 'react';
import '../styles/Button.css';

export default function Button({ value }) {
  const [text, setText] = useState(value);

  function handleClick() {
    setText('Você clicou!');
  }

  return <button onClick={handleClick}>{text}</button>;
}
