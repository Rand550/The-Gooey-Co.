import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';
import './Layout.css';

/** Scrolls to the top on page change, or to the element named in the #hash (e.g. /#build-a-box). */
function useScrollHandling() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    // Wait a frame so the target page has rendered before scrolling.
    const id = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);
}

export default function Layout() {
  useScrollHandling();

  return (
    <>
      <Navbar />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
