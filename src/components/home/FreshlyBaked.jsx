import { useState } from 'react';
import { productsByCategory } from '../../data/products.js';
import Button from '../ui/Button.jsx';
import Fig, { FigImage } from '../ui/Fig.jsx';
import FigmaWave from '../ui/FigmaWave.jsx';
import ProductCard from '../ui/ProductCard.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Tabs from '../ui/Tabs.jsx';
import './FreshlyBaked.css';

const tabs = [
  { id: 'cookies', label: 'Cookies' },
  { id: 'brownies', label: 'Brownies' },
];

// Figma: pink band from y 1688 to 2487 (799px). Positions are from the top of the band.
export default function FreshlyBaked() {
  const [category, setCategory] = useState('cookies');
  const featured = productsByCategory[category].filter((product) => product.featured);

  return (
    <section className="fresh">
      <div className="stage fresh__decor" style={{ '--stage-h': 0 }} aria-hidden="true">
        <Fig className="fresh__pin" x={-194} y={-82} w={407.106} h={236.601} iw={391} ih={115} rotate={-19.1}>
          <FigImage src="/images/decor/rolling-pin-fresh.svg" fit="fill" />
        </Fig>
      </div>

      <div className="stage-container fresh__inner">
        <SectionTitle className="section-title--figma" subtitle="Baked fresh, made with love, and ready to make your day sweeter.">
          Freshly Baked
        </SectionTitle>

        <div className="fresh__toolbar">
          <Tabs
            tabs={tabs}
            active={category}
            onChange={setCategory}
            label="Product category"
            idPrefix="fresh"
          />
          <Button to="/menu" className="fresh__all">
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
            <ProductCard key={product.id} product={product} variant="home" />
          ))}
        </div>
      </div>

      {/* Figma "Vector 6": pink wave that runs into the lavender Build a Box band */}
      <FigmaWave className="fresh__wave" color="var(--color-pink)" />
    </section>
  );
}
