import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById, fetchProducts } from '../api/products';
import useCart from '../context/CartContext';
import Card from '../components/Card';

function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
  });

  const { data: related = [] } = useQuery({
    queryKey: ['products', { category: product?.category }],
    queryFn: () => fetchProducts({ category: product?.category }),
    enabled: !!product,
    select: (data) => data.filter(p => p.id !== id).slice(0, 4),
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[3/4] bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="space-y-4 py-8">
            <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="text-amber-500 underline">Back to Shop</Link>
      </div>
    );
  }

  const size = selectedSize || product.sizes?.[0];
  const color = selectedColor || product.colors?.[0];

  const handleAdd = () => {
    addItem(product, size, color, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-amber-500 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100 font-medium">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900 relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span
                className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-black shadow-sm"
                style={{ backgroundColor: product.badgeColor || '#ffffff' }}
              >
                {product.badge}
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
            {product.category}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-amber-500 mb-6">${product.price.toFixed(2)}</p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size selector */}
          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
            <div className="mb-6">
              <label className="block text-sm font-bold mb-3">Size</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                      (selectedSize || product.sizes[0]) === s
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <label className="block text-sm font-bold mb-3">Color: {color}</label>
              <div className="flex gap-2">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                      (selectedColor || product.colors[0]) === c
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-lg font-bold"
              >
                −
              </button>
              <span className="px-4 py-3 text-sm font-bold min-w-[3rem] text-center">{qty}</span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-lg font-bold"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex-1 py-4 rounded-xl font-bold text-sm tracking-wide transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-black dark:bg-white text-white dark:text-black hover:opacity-90'
              }`}
            >
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-col items-center gap-1">
              <span className="material-symbols-outlined text-lg">local_shipping</span>
              Free Shipping
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="material-symbols-outlined text-lg">verified</span>
              Authentic
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="material-symbols-outlined text-lg">replay</span>
              30-Day Returns
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-extrabold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map(p => (
              <Card key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;
