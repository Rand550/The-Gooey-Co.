import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';

const STORAGE_KEY = 'gooey-cart';
const CartContext = createContext(null);

/*
 * A cart line looks like:
 * { key, type: 'product' | 'box', name, price, quantity, image?, items? }
 * For a box, `items` is [{ id, name, price, quantity, image }] and `price` is the price of one box.
 */

function loadCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((line) => line && line.key && line.quantity > 0) : [];
  } catch {
    return [];
  }
}

function saveCart(lines) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage may be unavailable (private mode, blocked cookies) — the cart still works for this visit.
  }
}

function cartReducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((line) => line.key === action.line.key);
      if (existing) {
        return lines.map((line) =>
          line.key === action.line.key ? { ...line, quantity: line.quantity + action.line.quantity } : line
        );
      }
      return [...lines, action.line];
    }
    case 'setQuantity': {
      if (action.quantity <= 0) return lines.filter((line) => line.key !== action.key);
      return lines.map((line) => (line.key === action.key ? { ...line, quantity: action.quantity } : line));
    }
    case 'remove':
      return lines.filter((line) => line.key !== action.key);
    case 'clear':
      return [];
    default:
      return lines;
  }
}

function productLine(product, quantity) {
  return {
    key: product.id,
    type: 'product',
    name: product.name,
    category: product.category,
    price: product.price,
    image: product.image,
    quantity,
  };
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, loadCart);
  // The cart sidebar (CartDrawer) is open or closed
  const [isOpen, setIsOpen] = useState(false);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    saveCart(lines);
  }, [lines]);

  const addProduct = useCallback((product, quantity = 1) => {
    dispatch({ type: 'add', line: productLine(product, quantity) });
  }, []);

  // items: [{ product, quantity }]
  const addBox = useCallback((items) => {
    const contents = items
      .filter((item) => item.quantity > 0)
      .map(({ product, quantity }) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      }));
    if (contents.length === 0) return;

    const pieces = contents.reduce((sum, item) => sum + item.quantity, 0);
    const price = contents.reduce((sum, item) => sum + item.price * item.quantity, 0);

    dispatch({
      type: 'add',
      line: {
        key: `box-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: 'box',
        name: `Build-a-Box (${pieces} pieces)`,
        price,
        quantity: 1,
        image: '/images/decor/box.jpg',
        items: contents,
      },
    });
  }, []);

  const setQuantity = useCallback((key, quantity) => {
    dispatch({ type: 'setQuantity', key, quantity });
  }, []);

  const setProductQuantity = useCallback(
    (product, quantity) => {
      const exists = lines.some((line) => line.key === product.id);
      if (quantity <= 0) {
        dispatch({ type: 'remove', key: product.id });
      } else if (exists) {
        dispatch({ type: 'setQuantity', key: product.id, quantity });
      } else {
        dispatch({ type: 'add', line: productLine(product, quantity) });
      }
    },
    [lines]
  );

  const getQuantity = useCallback(
    (key) => lines.find((line) => line.key === key)?.quantity ?? 0,
    [lines]
  );

  const remove = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    return {
      lines,
      count,
      total,
      addProduct,
      addBox,
      setProductQuantity,
      getQuantity,
      setQuantity,
      remove,
      clear,
      isOpen,
      openCart,
      closeCart,
    };
  }, [lines, addProduct, addBox, setProductQuantity, getQuantity, setQuantity, remove, clear, isOpen, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
