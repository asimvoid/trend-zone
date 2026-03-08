const products = [
  { id: '1', name: 'Urban Black Hoodie', image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600', price: 59.99, category: 'Hoodies', badge: 'New', badgeColor: '#fde047', description: 'A sleek urban hoodie crafted from premium cotton blend. Features a relaxed fit, kangaroo pocket, and ribbed cuffs for effortless street style.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Charcoal', 'Navy'], featured: true },
  { id: '2', name: 'Minimal White Sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', price: 89.99, category: 'Shoes', badge: 'Hot', badgeColor: '#fb7185', description: 'Clean-cut leather sneakers with a minimalist silhouette. Cushioned insole and durable rubber outsole for all-day comfort.', sizes: ['7', '8', '9', '10', '11'], colors: ['White', 'Off-White'], featured: true },
  { id: '3', name: 'Classic Denim Jacket', image: 'https://images.unsplash.com/photo-1542060748-10c28b62716f?w=600', price: 129.99, category: 'Jackets', description: 'Timeless denim jacket with a slightly cropped fit. Washed indigo finish with brass button details and chest pockets.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Indigo', 'Light Wash'] },
  { id: '4', name: 'Everyday Leather Backpack', image: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600', price: 74.99, category: 'Accessories', badge: 'Sale', badgeColor: '#86efac', description: 'Full-grain leather backpack with padded laptop compartment. Multiple interior pockets and adjustable straps.', sizes: ['One Size'], colors: ['Brown', 'Black', 'Tan'], featured: true },
  { id: '5', name: 'Oversized Graphic Tee', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', price: 34.99, category: 'T-Shirts', badge: 'New', badgeColor: '#fde047', description: 'Relaxed oversized tee with bold front graphic print. 100% organic cotton with a soft vintage wash.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Sage'] },
  { id: '6', name: 'Slim Fit Chinos', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600', price: 64.99, category: 'Pants', description: 'Tailored slim-fit chinos in stretch cotton twill. Versatile enough for work or weekend with a clean modern cut.', sizes: ['28', '30', '32', '34', '36'], colors: ['Khaki', 'Navy', 'Olive', 'Black'] },
  { id: '7', name: 'Wool Blend Overcoat', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600', price: 199.99, category: 'Jackets', badge: 'Premium', badgeColor: '#c4b5fd', description: 'Luxurious wool-blend overcoat with a structured silhouette. Notch lapels, hidden button closure, and satin lining.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Camel', 'Charcoal', 'Black'], featured: true },
  { id: '8', name: 'Canvas Low-Top Sneakers', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600', price: 49.99, category: 'Shoes', description: 'Classic canvas sneakers with vulcanized rubber sole. Lightweight and breathable for everyday wear.', sizes: ['7', '8', '9', '10', '11', '12'], colors: ['White', 'Black', 'Navy', 'Red'] },
  { id: '9', name: 'Ribbed Knit Beanie', image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600', price: 24.99, category: 'Accessories', badge: 'Sale', badgeColor: '#86efac', description: 'Soft merino wool blend beanie with a folded cuff. Warm, breathable, and perfect for layering.', sizes: ['One Size'], colors: ['Black', 'Grey', 'Burgundy', 'Forest Green'] },
  { id: '10', name: 'Cargo Joggers', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600', price: 54.99, category: 'Pants', badge: 'New', badgeColor: '#fde047', description: 'Modern cargo joggers with an elastic waist and tapered leg. Side pockets with snap closures and ribbed ankle cuffs.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Olive', 'Stone'] },
  { id: '11', name: 'Striped Oxford Shirt', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600', price: 69.99, category: 'Shirts', description: 'Classic button-down Oxford shirt with subtle stripe pattern. Woven cotton with a comfortable regular fit.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Blue/White', 'Pink/White'] },
  { id: '12', name: 'Leather Chelsea Boots', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600', price: 159.99, category: 'Shoes', badge: 'Hot', badgeColor: '#fb7185', description: 'Sleek leather Chelsea boots with elastic side panels. Stacked heel and pull tab for easy on/off.', sizes: ['7', '8', '9', '10', '11'], colors: ['Black', 'Brown'], featured: true },
  { id: '13', name: 'Puffer Vest', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600', price: 84.99, category: 'Jackets', description: 'Lightweight quilted puffer vest with synthetic fill. Stand collar and zip pockets for layering versatility.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Olive'] },
  { id: '14', name: 'Vintage Wash Jeans', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600', price: 79.99, category: 'Pants', description: 'Relaxed straight-leg jeans with a vintage faded wash. Heavy-weight denim with subtle distressing details.', sizes: ['28', '30', '32', '34', '36'], colors: ['Light Wash', 'Medium Wash'] },
  { id: '15', name: 'Crossbody Sling Bag', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600', price: 39.99, category: 'Accessories', description: 'Compact nylon crossbody bag with adjustable strap. Water-resistant with multiple zip compartments.', sizes: ['One Size'], colors: ['Black', 'Olive', 'Navy'] },
  { id: '16', name: 'Heavyweight Crewneck', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600', price: 44.99, category: 'Hoodies', badge: 'New', badgeColor: '#fde047', description: 'Premium heavyweight cotton crewneck sweatshirt. Brushed fleece interior with ribbed trim for a cozy fit.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Heather Grey', 'Black', 'Navy', 'Cream'] },
  { id: '17', name: 'Linen Camp Collar Shirt', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600', price: 59.99, category: 'Shirts', badge: 'Sale', badgeColor: '#86efac', description: 'Relaxed linen shirt with a camp collar. Breezy and lightweight, perfect for warm weather and vacation style.', sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Sky Blue', 'Sand'] },
  { id: '18', name: 'Running Performance Sneakers', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600', price: 119.99, category: 'Shoes', description: 'Engineered mesh running shoes with responsive foam midsole. Lightweight design for training and everyday wear.', sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Black/White', 'Grey/Volt', 'Navy/Red'] },
  { id: '19', name: 'Polarized Sunglasses', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600', price: 54.99, category: 'Accessories', description: 'Retro-inspired polarized sunglasses with acetate frames. UV400 protection with spring hinges for comfortable wear.', sizes: ['One Size'], colors: ['Tortoise', 'Black', 'Clear'] },
  { id: '20', name: 'Zip-Up Track Jacket', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600', price: 74.99, category: 'Jackets', badge: 'Hot', badgeColor: '#fb7185', description: 'Retro-inspired track jacket with contrast piping. Full zip with stand collar and side pockets.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black/White', 'Navy/Red', 'Green/Cream'], featured: true },
  { id: '21', name: 'Essential V-Neck Tee', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', price: 29.99, category: 'T-Shirts', description: 'Everyday essential V-neck tee in soft Pima cotton. Slim fit with a clean finished neckline.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Grey', 'Navy', 'Olive'] },
  { id: '22', name: 'Leather Minimalist Watch', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600', price: 149.99, category: 'Accessories', badge: 'Premium', badgeColor: '#c4b5fd', description: 'Sleek minimalist watch with genuine leather strap. Japanese quartz movement with sapphire crystal glass.', sizes: ['One Size'], colors: ['Black/Silver', 'Brown/Gold', 'Tan/Rose Gold'], featured: true },
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchProducts({ category, search, maxPrice, sortBy } = {}) {
  await delay(300);
  let result = [...products];

  if (category && category !== 'All') {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (maxPrice !== undefined) {
    result = result.filter(p => p.price <= maxPrice);
  }

  if (sortBy) {
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'newest': result.sort((a, b) => Number(b.id) - Number(a.id)); break;
    }
  }

  return result;
}

export async function fetchProductById(id) {
  await delay(200);
  const product = products.find(p => p.id === id);
  if (!product) throw new Error('Product not found');
  return product;
}

export async function fetchFeaturedProducts() {
  await delay(250);
  return products.filter(p => p.featured);
}

export function getCategories() {
  return ['All', ...new Set(products.map(p => p.category))];
}
