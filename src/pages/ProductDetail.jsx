import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data';
import { ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

const formatNaira = (amount) => '₦' + amount.toLocaleString('en-NG');
const getSavePct = (original, price) => Math.round(((original - price) / original) * 100);

const handleWhatsApp = (product) => {
  const phoneNumber = '2349091583533';
  const text = `Hello, I am interested in getting a quote for:\n\n- Product: ${product.name}\n- SKU: ${product.sku}\n- Price: ${formatNaira(product.price)}\n\nPlease confirm availability and supply details.`;
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`, '_blank');
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const related = products
    .filter(p => p.categoryId === product?.categoryId && p.id !== id)
    .slice(0, 3);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [id]);

  if (!product) {
    return (
      <div className="page-wrapper">
        <Navbar searchQuery="" onSearchChange={() => {}} />
        <div style={{ padding: '5rem 2rem', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-heading)', marginBottom: '1rem' }}>Product not found</h2>
          <Link to="/" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>← Back to Catalogue</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <Navbar searchQuery="" onSearchChange={() => {}} />

      <div className="detail-page">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} className="breadcrumb-sep" />
          <Link to={`/?cat=${product.categoryId}`}>{product.category}</Link>
          <ChevronRight size={13} className="breadcrumb-sep" />
          <span style={{ color: 'var(--text-heading)', fontWeight: 500 }}>
            {product.sku}
          </span>
        </nav>

        {/* Main Detail Grid */}
        <div className="detail-grid">
          {/* Image */}
          <div className="detail-img-wrap">
            <img src={product.image} alt={product.name} className="detail-img" />
          </div>

          {/* Info Panel */}
          <div>
            <div className="detail-meta-row">
              <span className="detail-category-badge">{product.category}</span>
              <span className="detail-sku">SKU: {product.sku}</span>
              {!product.inStock && (
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--out-stock)' }}>
                  Out of Stock
                </span>
              )}
            </div>

            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-pricing">
              <span className="detail-price">{formatNaira(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="detail-original">{formatNaira(product.originalPrice)}</span>
                  <span className="detail-save">
                    Save {getSavePct(product.originalPrice, product.price)}%
                  </span>
                </>
              )}
            </div>

            <p className="detail-desc">{product.description}</p>

            {/* Specs */}
            <div className="detail-specs">
              <p className="detail-specs-title">Key Specifications</p>
              {product.features.map((feat, i) => (
                <div key={i} className="spec-row">
                  <CheckCircle2 size={15} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="detail-cta-box">
              <p className="detail-cta-label">
                We don't sell online. Browse, then request a quote or confirm availability directly via WhatsApp.
              </p>
              {product.inStock ? (
                <button className="btn-whatsapp-lg" onClick={() => handleWhatsApp(product)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.487"/>
                  </svg>
                  Enquire on WhatsApp
                </button>
              ) : (
                <div className="btn-disabled" style={{ padding: '0.875rem', borderRadius: '8px', textAlign: 'center', fontSize: '14px' }}>
                  Currently Out of Stock — Contact us for ETA
                </div>
              )}
              <p className="detail-cta-note">
                A pre-filled message with the product name and SKU will be sent automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                Related Products
              </h2>
              <Link to={`/?cat=${product.categoryId}`} style={{ fontSize: '13px', color: 'var(--accent-blue)', fontWeight: 600 }}>
                View all in {product.category} →
              </Link>
            </div>
            <div className="product-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
