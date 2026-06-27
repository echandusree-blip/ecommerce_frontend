import React, { useState } from 'react';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div>
      {/* 1. THE BUTTON */}
      <button onClick={() => setIsCartOpen(true)} style={{ fontSize: '20px', padding: '20px' }}>
        Click Me To Open Cart
      </button>

      {/* 2. THE DRAWER (ONLY SHOWS IF ISCARTOPEN IS TRUE) */}
      {isCartOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'red', zIndex: 9999 }}>
          <h1>The Cart Drawer Is Open!</h1>
          <button onClick={() => setIsCartOpen(false)}>Close It</button>
        </div>
      )}
    </div>
  );
}