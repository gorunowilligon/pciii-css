import React, { useState } from 'react';
import '../styles/Label.css';

export default function Label({ text }) {
  const [value, setValue] = useState(text);

  return (
    <>
      <label className="label">{value}</label>
    </>
  );
}
