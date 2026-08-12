import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { products } from '../data';

const TABS = ['All Products', 'New Arrivals', 'Popular', 'On Sale'];

const Home = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('All Products');
  const [loading, setLoading] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Sync category from URL query
  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  // Simulate brief loading on filter change for skeleton UX
  const triggerLoad = () => {
    setLoading(true);
    setAnimKey(k => k + 1);
    setTimeout(() => setLoading(false), 350);
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    triggerLoad();
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    triggerLoad();
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(p => p.categoryId === activeCategory);
    }

    // Tab filter
    if (activeTab === 'New Arrivals') result = result.filter(p => p.isNew);
    if (activeTab === 'Popular')      result = result.filter(p => p.isPopular);
    if (activeTab === 'On Sale')      result = result.filter(p => p.onSale);

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeCategory, activeTab, searchQuery]);

  return (
    <div className="page-wrapper">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="catalog-layout">
        <Sidebar activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />

        {/* ── Main Content ── */}
        <main style={{ flex: 1, minWidth: 0 }}>
          <HeroBanner />

          {/* Tab Bar */}
          <div className="tab-bar">
            {TABS.map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="results-bar">
            <p className="results-count">
              Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
              {activeCategory !== 'all' ? ` in this category` : ''}
              {searchQuery ? ` for "${searchQuery}"` : ''}
            </p>
          </div>

          {/* Product Grid */}
          <div className="product-grid" key={animKey}>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            ) : filteredProducts.length === 0 ? (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try adjusting your search, category, or filters.</p>
              </div>
            ) : (
              filteredProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  style={{ animationDelay: `${i * 40}ms` }}
                />
              ))
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
