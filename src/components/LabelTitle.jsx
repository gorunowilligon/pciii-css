import React, { useState } from 'react';
import '../styles/LabelTitle.css';

export default function LabelTitle({ text }) {
  const [value, setValue] = useState(text);

  return (
    <>
      <label className="label-title">{value}</label>
    </>
  );
}
