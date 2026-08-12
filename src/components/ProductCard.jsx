import React from 'react';
import { Link } from 'react-router-dom';

const formatNaira = (amount) =>
  '₦' + amount.toLocaleString('en-NG');

const getSavePct = (original, price) =>
  Math.round(((original - price) / original) * 100);

const handleWhatsAppClick = (product, e) => {
  e.preventDefault();
  e.stopPropagation();
  const phoneNumber = '2349091583533';
  const text = `Hello, I am interested in getting a quote for:\n\n- Product: ${product.name}\n- SKU: ${product.sku}\n- Price: ${formatNaira(product.price)}\n\nPlease confirm availability and supply details.`;
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`, '_blank');
};

const ProductCard = ({ product, style }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card card-enter" style={style}>
      {/* Image — fixed height, local stacking context */}
      <div className="card-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="card-img"
          loading="lazy"
        />

        {/* Badges — positioned within card-img-wrap, no z-index leaking out */}
        <div className="card-badges">
          {!product.inStock && <span className="card-badge badge-out">Out of Stock</span>}
          {product.isNew && product.inStock && <span className="card-badge badge-new">New</span>}
          {product.onSale && product.inStock && <span className="card-badge badge-sale">Sale</span>}
          {product.isPopular && product.inStock && !product.onSale && (
            <span className="card-badge badge-pop">Popular</span>
          )}
        </div>
      </div>

      {/* Card Body — normal flow, no absolute positioning */}
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-name">{product.name}</h3>
        <p className="card-sku">
          Code: <span className="card-sku-code">{product.sku}</span>
        </p>

        <div className="card-pricing">
          <span className="card-price">{formatNaira(product.price)}</span>
          {product.originalPrice && (
            <>
              <span className="card-original-price">{formatNaira(product.originalPrice)}</span>
              <span className="card-save-tag">
                -{getSavePct(product.originalPrice, product.price)}%
              </span>
            </>
          )}
        </div>

        <div className="card-footer">
          <div className="card-stock-row">
            <span className={`stock-dot ${product.inStock ? 'in' : 'out'}`} />
            <span className={`stock-label ${product.inStock ? 'in' : 'out'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {product.inStock ? (
            <button
              className="btn-whatsapp"
              onClick={(e) => handleWhatsAppClick(product, e)}
              aria-label={`Enquire about ${product.name} on WhatsApp`}
            >
              <svg className="wa-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.487"/>
              </svg>
              Enquire on WhatsApp
            </button>
          ) : (
            <div className="btn-disabled">Currently Unavailable</div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
