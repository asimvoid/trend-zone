import { Link } from 'react-router-dom';
import useCart from '../context/CartContext';

function CartItem({ item, index }) {
  const { removeItem, updateQty } = useCart();

  return (
    <div className="flex gap-4 sm:gap-6 py-6 border-b border-slate-100 dark:border-slate-800">
      {/* Image */}
      <Link to={`/product/${item.id}`} className="shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-28 sm:w-28 sm:h-32 object-cover rounded-xl bg-slate-100 dark:bg-slate-900"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <Link to={`/product/${item.id}`} className="font-bold text-base sm:text-lg hover:text-amber-500 transition-colors line-clamp-1">
            {item.name}
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {item.size && `Size: ${item.size}`}
            {item.size && item.color && ' · '}
            {item.color && `Color: ${item.color}`}
          </p>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity */}
          <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg">
            <button
              onClick={() => updateQty(index, item.qty - 1)}
              className="px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-bold"
            >
              −
            </button>
            <span className="px-3 py-1.5 text-sm font-bold min-w-[2rem] text-center">{item.qty}</span>
            <button
              onClick={() => updateQty(index, item.qty + 1)}
              className="px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-bold"
            >
              +
            </button>
          </div>

          {/* Price + Remove */}
          <div className="flex items-center gap-4">
            <span className="font-extrabold text-lg">
              ${(item.price * item.qty).toFixed(2)}
            </span>
            <button
              onClick={() => removeItem(index)}
              className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950 text-slate-400 hover:text-red-500 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-xl">delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
