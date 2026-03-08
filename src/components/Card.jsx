import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import useCart from '../context/CartContext';

function Card({ product }) {
    const { addItem } = useCart();

    const handleQuickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product, product.sizes?.[0] || 'One Size', product.colors?.[0] || 'Default');
    };

    return (
        <Link to={`/product/${product.id}`} className="group relative block">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-4 bottom-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button
                        onClick={handleQuickAdd}
                        className="w-full bg-white text-black py-4 rounded-xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors"
                    >
                        <ShoppingCart size={18} />
                        Quick Add
                    </button>
                </div>
            </div>

            <div className="mt-4 flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg group-hover:text-amber-500 transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                        {product.category}
                    </p>
                </div>
                <span className="font-extrabold text-lg">
                    ${product.price.toFixed(2)}
                </span>
            </div>
        </Link>
    );
}

export default Card;
