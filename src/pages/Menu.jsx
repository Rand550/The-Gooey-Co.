import { useState } from 'react';
import { allProducts } from '../data/products.js';
import MenuHero from '../components/menu/MenuHero.jsx';
import ProductCard from '../components/ui/ProductCard.jsx';
import SearchField from '../components/ui/SearchField.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import './Menu.css';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'brownies', label: 'Brownies' },
];

export default function Menu() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();
  const products = allProducts.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      (!search || `${product.name} ${product.description}`.toLowerCase().includes(search))
  );

  return (
    <>
      <MenuHero />

      <section className="menu doodle-bg">
        <div className="container">
          <SectionTitle subtitle="Baked fresh, made with love, and ready to make your day sweeter.">
            Freshly Baked
          </SectionTitle>

          <div className="menu__toolbar">
            <Tabs
              tabs={filters}
              active={category}
              onChange={setCategory}
              variant="outline"
              label="Filter the menu"
              idPrefix="menu"
            />

            <SearchField
              value={query}
              onChange={setQuery}
              label="Search the menu"
              placeholder="Search Goodies"
            />
          </div>

          <div className="menu__grid" id="menu-panel" role="tabpanel" aria-labelledby={`menu-tab-${category}`}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {products.length === 0 && (
            <p className="menu__empty" role="status">
              No goodies match “{query.trim()}”. Try another flavour!
            </p>
          )}
        </div>
      </section>
    </>
  );
}
