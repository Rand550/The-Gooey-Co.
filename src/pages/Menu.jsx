import { brownies, cookies } from '../data/products.js';
import Button from '../components/ui/Button.jsx';
import ProductCard from '../components/ui/ProductCard.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Wave from '../components/ui/Wave.jsx';
import './Menu.css';

const sections = [
  { id: 'cookies', title: 'Cookies', products: cookies },
  { id: 'brownies', title: 'Brownies', products: brownies },
];

export default function Menu() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Menu</h1>
          <p className="page-header__text">Every treat is baked fresh daily. Tap + to add it to your cart.</p>
          <div className="page-header__actions">
            <Button to="/#build-a-box">Build a Box</Button>
          </div>
        </div>
        <Wave color="var(--color-cream)" />
      </header>

      <div className="container page-body">
        {sections.map((section) => (
          <section key={section.id} className="menu__section" aria-labelledby={`menu-${section.id}`}>
            <SectionTitle align="left" className="menu__title">
              <span id={`menu-${section.id}`}>{section.title}</span>
            </SectionTitle>
            <div className="menu__grid">
              {section.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
