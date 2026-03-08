import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Section from '../components/Section';
import Card from '../components/Card';
import { fetchFeaturedProducts } from '../api/products';

function Home() {
  const { data: featured = [], isLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: fetchFeaturedProducts,
  });

  return (
    <>
      <Section />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-2">Curated for You</p>
            <h2 className="text-3xl md:text-4xl font-extrabold">Featured Products</h2>
          </div>
          <Link
            to="/shop"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold hover:text-amber-500 transition-colors"
          >
            View All
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                <div className="mt-4 h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="mt-2 h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.slice(0, 8).map(product => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="sm:hidden mt-8 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-amber-500 transition-colors"
          >
            View All Products
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-black dark:bg-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white dark:text-black mb-3">
              Get 20% Off Your First Order
            </h3>
            <p className="text-slate-400 dark:text-slate-600 max-w-md">
              Sign up for our newsletter and get an exclusive discount on your first purchase.
            </p>
          </div>
          <Link
            to="/shop"
            className="shrink-0 bg-amber-500 text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-amber-400 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
