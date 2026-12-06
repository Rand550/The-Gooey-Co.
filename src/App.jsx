import { useEffect } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { useCart } from './context/CartContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import OurStory from './pages/OurStory.jsx';
import Menu from './pages/Menu.jsx';
import Events from './pages/Events.jsx';
import NotFound from './pages/NotFound.jsx';

// The cart is a sidebar, not a page: an old /cart link opens it over the homepage.
function OpenCart() {
  const { openCart } = useCart();
  useEffect(() => {
    openCart();
  }, [openCart]);
  return <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/events" element={<Events />} />
        <Route path="/cart" element={<OpenCart />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
