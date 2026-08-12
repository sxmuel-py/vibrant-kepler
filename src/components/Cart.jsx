import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, generateWhatsAppLink } from '../utils/whatsapp';

export default function Cart({ isOpen, onClose }) {
  const { config, cart, updateQuantity, removeFromCart } = useStore();
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    type: 'Delivery',
    address: '',
    note: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = customer.type === 'Delivery' ? config.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const handleOrder = () => {
    if (!customer.name || !customer.phone) {
      alert("Please enter your name and phone number.");
      return;
    }
    if (customer.type === 'Delivery' && !customer.address) {
      alert("Please enter your delivery address.");
      return;
    }
    if (subtotal < config.minimumOrder) {
      alert(`Minimum order is ${formatCurrency(config.minimumOrder, config.currency)}`);
      return;
    }

    const link = generateWhatsAppLink(config, cart, customer);
    window.location.href = link;
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="animate-fade-in"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 40,
          backdropFilter: 'blur(4px)'
        }}
        onClick={onClose}
      />

      {/* Drawer / Bottom Sheet */}
      <div className="cart-drawer open">
        <div style={{
          padding: '1.25rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={20} /> Your Cart
          </h2>
          <button onClick={onClose} style={{ padding: '0.5rem', backgroundColor: 'var(--background)', borderRadius: '50%' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--muted)', marginTop: '2rem' }}>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Cart Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img src={item.image} alt={item.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0 }}>{item.name}</h4>
                      <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>
                        {formatCurrency(item.price, config.currency)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--background)', borderRadius: 'var(--radius)', padding: '0.25rem' }}>
                      <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '0.25rem' }}>
                        <Minus size={16} />
                      </button>
                      <span style={{ fontSize: '0.875rem', fontWeight: 600, minWidth: '1.5rem', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '0.25rem' }}>
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ color: 'var(--muted)', padding: '0.5rem' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />

              {/* Checkout Form */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Customer Details</h3>
                
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={customer.name}
                  onChange={e => setCustomer({...customer, name: e.target.value})}
                />
                
                <input 
                  type="tel" 
                  placeholder="Phone Number (e.g. 08012345678)" 
                  value={customer.phone}
                  onChange={e => setCustomer({...customer, phone: e.target.value})}
                />
                
                <select 
                  value={customer.type}
                  onChange={e => setCustomer({...customer, type: e.target.value})}
                >
                  <option value="Delivery">Delivery</option>
                  <option value="Pickup">Pickup</option>
                </select>

                {customer.type === 'Delivery' && (
                  <textarea 
                    placeholder="Full Delivery Address" 
                    rows={2}
                    value={customer.address}
                    onChange={e => setCustomer({...customer, address: e.target.value})}
                  />
                )}

                <textarea 
                  placeholder="Order Note (Optional)" 
                  rows={2}
                  value={customer.note}
                  onChange={e => setCustomer({...customer, note: e.target.value})}
                />
              </div>

              {/* Order Summary */}
              <div style={{ backgroundColor: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--muted)' }}>Subtotal</span>
                  <span>{formatCurrency(subtotal, config.currency)}</span>
                </div>
                {customer.type === 'Delivery' && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--muted)' }}>Delivery Fee</span>
                    <span>{formatCurrency(config.deliveryFee, config.currency)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--primary)' }}>{formatCurrency(total, config.currency)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '1.25rem', borderTop: '1px solid var(--border)' }}>
            {subtotal < config.minimumOrder && (
              <p style={{ color: '#dc3545', fontSize: '0.875rem', marginBottom: '0.75rem', textAlign: 'center' }}>
                Minimum order is {formatCurrency(config.minimumOrder, config.currency)}
              </p>
            )}
            <button 
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '1rem', padding: '1rem' }}
              onClick={handleOrder}
              disabled={subtotal < config.minimumOrder}
            >
              Order via WhatsApp →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
