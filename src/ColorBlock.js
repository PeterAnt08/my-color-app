import React, { useState, useEffect } from 'react';

const ColorBlock = () => {
  const [color, setColor] = useState('red');

  useEffect(() => {
    console.log("Поточний колір:", color);
  }, [color]);

  const toggleColor = () => {
    setColor((prevColor) => (prevColor === 'red' ? 'blue' : 'red'));
  };

  const blockStyle = {
    width: '200px',
    height: '200px',
    backgroundColor: color,
    margin: '20px auto',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold'
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={blockStyle}>
        {color.toUpperCase()}
      </div>
      <button onClick={toggleColor} style={{ padding: '10px 20px' }}>
        Змінити колір
      </button>
    </div>
  );
};

export default ColorBlock;