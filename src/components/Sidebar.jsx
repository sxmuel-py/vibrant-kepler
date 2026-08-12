import React, { useState } from 'react';
import { categories, finishes, products } from '../data';

const Sidebar = ({ activeCategory, onCategoryChange }) => {
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedFinishes, setSelectedFinishes] = useState([]);

  const toggleFinish = (finish) => {
    setSelectedFinishes(prev =>
      prev.includes(finish) ? prev.filter(f => f !== finish) : [...prev, finish]
    );
  };

  const getCategoryCount = (catId) => {
    if (catId === 'all') return products.length;
    return products.filter(p => p.categoryId === catId).length;
  };

  return (
    <aside className="sidebar">
      {/* Category List */}
      <div className="sidebar-section">
        <div className="sidebar-header">Browse Categories</div>
        <ul className="category-list">
          {categories.map(cat => (
            <li key={cat.id}>
              <button
                className={`category-item ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span>{cat.name}</span>
                <span className="category-count">{getCategoryCount(cat.id)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Filters */}
      <div className="sidebar-section">
        <div className="sidebar-header">Quick Filters</div>

        {/* In-Stock Toggle */}
        <button className="stock-toggle" onClick={() => setInStockOnly(v => !v)}>
          <span className="stock-toggle-label">In Stock Only</span>
          <div className={`toggle-switch ${inStockOnly ? 'on' : ''}`}>
            <div className="toggle-knob" />
          </div>
        </button>

        <div className="filter-divider" />

        {/* Finish Filter */}
        <div className="filter-group">
          <div className="filter-label">Finish</div>
          <div className="filter-options">
            {finishes.slice(1).map(finish => (
              <label key={finish} className="filter-option">
                <input
                  type="checkbox"
                  checked={selectedFinishes.includes(finish)}
                  onChange={() => toggleFinish(finish)}
                />
                <span className="filter-option-label">{finish}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
