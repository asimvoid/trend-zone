import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-2xl font-extrabold tracking-tight">
              TrendZone
            </Link>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Elevate your wardrobe with bold, trend-setting fashion. Quality pieces that define your unique style.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-lg">share</span>
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-lg">tag</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Shop</h4>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/shop" className="hover:text-amber-500 transition-colors">All Products</Link></li>
              <li><Link to="/shop?badge=New" className="hover:text-amber-500 transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?category=Shoes" className="hover:text-amber-500 transition-colors">Shoes</Link></li>
              <li><Link to="/shop?category=Jackets" className="hover:text-amber-500 transition-colors">Jackets</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-amber-500 transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Support</h4>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Newsletter</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Get 10% off your first order and stay updated on new drops.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-transparent text-sm focus:outline-none focus:border-amber-500 transition-colors min-w-0"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shrink-0"
              >
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} TrendZone. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
