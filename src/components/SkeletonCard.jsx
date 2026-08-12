import React from 'react';

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton-img" />
    <div className="skeleton-body">
      <div className="skeleton-line" style={{ height: '10px', width: '50%' }} />
      <div className="skeleton-line" style={{ height: '14px', width: '90%' }} />
      <div className="skeleton-line" style={{ height: '14px', width: '70%' }} />
      <div className="skeleton-line" style={{ height: '11px', width: '35%' }} />
      <div style={{ marginTop: '0.5rem' }}>
        <div className="skeleton-line" style={{ height: '20px', width: '55%', marginBottom: '0.5rem' }} />
        <div className="skeleton-line" style={{ height: '36px', width: '100%', borderRadius: '8px' }} />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
