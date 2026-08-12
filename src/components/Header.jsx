import React from 'react';
import { ShoppingBag, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Header({ setIsCartOpen }) {
  const { config, cart } = useStore();
  
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      backgroundColor: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      zIndex: 10,
      padding: '1rem 0'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.5rem' }}>{config.logo}</span>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1 }}>{config.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
              <span style={{ 
                display: 'inline-block', 
                width: 8, 
                height: 8, 
                borderRadius: '50%', 
                backgroundColor: config.isOpen ? '#25D366' : '#dc3545'
              }} />
              <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                {config.isOpen ? "We're open" : "Currently closed"}
              </span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsCartOpen(true)}
          style={{
            position: 'relative',
            padding: '0.5rem',
            backgroundColor: 'var(--background)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ShoppingBag size={24} />
          {cartItemCount > 0 && (
            <span style={{
              position: 'absolute',
              top: -8,
              right: -8,
              backgroundColor: 'var(--primary)',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              minWidth: 20,
              height: 20,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 4px'
            }}>
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
