import { useState } from 'react';
import { productsByCategory } from '../../data/products.js';
import Button from '../ui/Button.jsx';
import ProductCard from '../ui/ProductCard.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Tabs from '../ui/Tabs.jsx';
import Wave from '../ui/Wave.jsx';
import './FreshlyBaked.css';

const tabs = [
  { id: 'cookies', label: 'Cookies' },
  { id: 'brownies', label: 'Brownies' },
];

export default function FreshlyBaked() {
  const [category, setCategory] = useState('cookies');
  const featured = productsByCategory[category].filter((product) => product.featured);

  return (
    <section className="section section--pink fresh">
      <div className="container">
        {/* TODO: replace the subtitle with the exact copy from the design. */}
        <SectionTitle subtitle="Our customers’ favourites, baked fresh every single day.">Freshly Baked</SectionTitle>

        <div className="fresh__toolbar">
          <Tabs
            tabs={tabs}
            active={category}
            onChange={setCategory}
            label="Product category"
            idPrefix="fresh"
          />
          <Button to="/menu" variant="light" size="sm">
            View All
          </Button>
        </div>

        <div
          className="fresh__grid"
          id="fresh-panel"
          role="tabpanel"
          aria-labelledby={`fresh-tab-${category}`}
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <Wave color="var(--color-lavender-light)" flip />
    </section>
  );
}
