import { Link } from 'react-router-dom';
import useCart from '../context/CartContext';
import CartItem from '../components/CartItem';

function Cart() {
  const { cart, clearCart, totalItems, totalPrice } = useCart();
  const shipping = totalPrice >= 150 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-6 block">
          shopping_bag
        </span>
        <h1 className="text-3xl font-extrabold mb-4">Your Cart is Empty</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
          Looks like you haven't added anything to your cart yet. Start exploring our collections!
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Start Shopping
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100 font-medium">Cart</span>
      </nav>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold">Shopping Cart ({totalItems})</h1>
        <button
          onClick={clearCart}
          className="text-sm text-slate-500 hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-base">delete_sweep</span>
          Clear All
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {cart.map((item, index) => (
            <CartItem key={`${item.id}-${item.size}-${item.color}`} item={item} index={index} />
          ))}

          {/* Continue Shopping */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-slate-500 hover:text-amber-500 transition-colors"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Subtotal ({totalItems} items)</span>
                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-500">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Estimated Tax</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 rounded-lg px-3 py-2 mt-2">
                  Add ${(150 - totalPrice).toFixed(2)} more for free shipping!
                </p>
              )}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 mt-4 pt-4">
              <div className="flex justify-between text-lg font-extrabold">
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full mt-6 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold text-sm tracking-wide hover:opacity-90 transition-opacity">
              Proceed to Checkout
            </button>

            {/* Payment methods */}
            <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
              <span className="material-symbols-outlined text-base">lock</span>
              Secure checkout · SSL encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
