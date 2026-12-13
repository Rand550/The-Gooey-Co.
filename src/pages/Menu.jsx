import { useMemo, useState } from 'react';
import { allProducts } from '../data/products.js';
import ProductCard from '../components/ui/ProductCard.jsx';
import SectionTitle, { Spark } from '../components/ui/SectionTitle.jsx';
import Fig, { FigImage } from '../components/ui/Fig.jsx';
import FilterBar from '../components/ui/FilterBar.jsx';
import './Menu.css';

const filters = [
  { id: 'all', label: 'All', width: 72 },
  { id: 'cookies', label: 'Cookies', width: 112 },
  { id: 'brownies', label: 'Brownies', width: 122 },
];

// Figma "Menu" frame. Header positions are Figma pixels from the bottom of the navbar (Figma y − 123).
function MenuHeader() {
  return (
    <header className="menu-header">
      <div className="stage menu-header__stage" style={{ '--stage-h': 433 }}>
        <div className="menu-header__decor" aria-hidden="true">
          <Fig x={-156} y={96} w={511} h={452}>
            <FigImage src="/images/decor/parchment-left.webp" />
          </Fig>
          <Fig x={-109.08} y={102.6} w={447} h={438.18} iw={359.62} ih={346.11} rotate={17.49}>
            <FigImage src="/images/cookies/bueno.webp" />
          </Fig>
          <Fig x={1100} y={-170.49} w={524.8} h={524.8} iw={424.67} ih={424.67} rotate={15.91}>
            <FigImage src="/images/decor/parchment-right.webp" />
          </Fig>
          <Fig x={1190.4} y={-157.36} w={430.58} h={434.61} iw={347.13} ih={352.99} rotate={15.91}>
            <FigImage src="/images/brownies/chocolate.webp" />
          </Fig>
          <Fig x={350} y={21} w={177} h={151}>
            <FigImage src="/images/decor/rolling-pin-menu.svg" fit="fill" />
          </Fig>
          {/* Cookie tray where the Figma whisk and bowl were */}
          <Fig x={980} y={258} w={150} h={97}>
            <FigImage src="/images/events/cookie-tray.webp" />
          </Fig>
        </div>

        <div className="menu-header__copy">
          <h1 className="menu-header__title">
            <Spark className="menu-header__spark menu-header__spark--left" />
            All Things Gooey!
            <Spark className="menu-header__spark" />
          </h1>
          <p className="menu-header__text">
            From chocolate-loaded classics to colorful creations, explore all the sweet treats we’ve baked just for
            you!
          </p>
        </div>

        {/* Figma "Union": the cream wave the page below flows up into */}
        <svg className="menu-header__wave" viewBox="-47 0 1608 118" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1205 0C1369 0 1561 68 1561 68L783 118L-47 68C-47 68 161 0 349 0C537 0 633 42 783 42C933 42 1041 0 1205 0Z" />
        </svg>
      </div>
    </header>
  );
}

export default function Menu() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const products = useMemo(() => {
    const text = query.trim().toLowerCase();
    return allProducts.filter(
      (product) =>
        (filter === 'all' || product.category === filter) &&
        (!text || product.name.toLowerCase().includes(text)),
    );
  }, [filter, query]);

  return (
    <>
      <MenuHeader />

      <section className="menu" aria-label="Freshly Baked">
        <div className="menu__pattern" aria-hidden="true" />

        <div className="stage-container menu__inner">
          <SectionTitle
            className="section-title--figma menu__title"
            subtitle="Baked fresh, made with love, and ready to make your day sweeter."
          >
            Freshly Baked
          </SectionTitle>

          <FilterBar
            className="menu__toolbar"
            filters={filters}
            active={filter}
            onFilter={setFilter}
            query={query}
            onQuery={setQuery}
          />

          {products.length > 0 ? (
            <div className="menu__grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} variant="menu" />
              ))}
            </div>
          ) : (
            <p className="menu__empty" role="status">
              No goodies match “{query.trim()}”. Try another flavour!
            </p>
          )}
        </div>
      </section>
    </>
  );
}
