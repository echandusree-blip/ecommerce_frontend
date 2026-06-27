import React from 'react';
import { ShoppingBag, Users, ShoppingCart, SlidersHorizontal } from 'lucide-react';

export default function Navbar({ cartCount, onCartClick }) {
  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontWeight: 'bold', fontSize: '20px' }}>
        <ShoppingBag size={24} />
        <span>CoShop</span>
      </div>

      {/* Right Side: Filter, Active Pools, and Cart */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#4b5563' }}>
          <SlidersHorizontal size={18} /> Filter
        </button>
        <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#4b5563' }}>
          <Users size={18} /> Active Pools
        </button>
        <button onClick={onCartClick} style={{ background: 'none', border: 'none', position: 'relative', cursor: 'pointer', color: '#4f46e5' }}>
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', color: '#fff', fontSize: '10px', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}