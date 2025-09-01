// src/FruitList.js
import React from 'react';

function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry', 'Mango', 'Orange'];

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>🍓 Fruit List</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {fruits.map((fruit, index) => (
          <React.Fragment key={index}>
            <li style={{ margin: '10px 0', fontSize: '1.2rem' }}>{fruit}</li>
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;