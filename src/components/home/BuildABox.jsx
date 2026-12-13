import { useEffect, useRef, useState } from "react";
import { allProducts, productsByCategory } from "../../data/products.js";
import { useCart } from "../../context/CartContext.jsx";
import { formatPrice } from "../../utils/format.js";
import Button from "../ui/Button.jsx";
import Fig, { FigImage } from "../ui/Fig.jsx";
import ProductImage from "../ui/ProductImage.jsx";
import SkeletonImage from "../ui/SkeletonImage.jsx";
import QuantityStepper from "../ui/QuantityStepper.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import Tabs from "../ui/Tabs.jsx";
import "./BuildABox.css";

// A box holds exactly 3, 6 or 9 treats.
const BOX_SIZES = [3, 6, 9];

const tabs = [
  { id: "cookies", label: "Cookies" },
  { id: "brownies", label: "Brownies" },
];

// Short tile names used in the Build a Box design.
const tileLabels = {
  "cookie-birthday": "BDAY Cookie",
};

// Tile order from the Figma design (Build a Box shows cookies in a different order than the menu).
const tileOrder = {
  cookies: [
    "cookie-bueno",
    "cookie-chocolate",
    "cookie-birthday",
    "cookie-oreo",
    "cookie-lotus",
    "cookie-pistachio",
  ],
};

// Photo framing inside a 221 × 321 tile, from Figma (tile pixels). Photos not listed use `defaultArt`.
const tileArt = {
  "cookie-bueno": { x: 18, y: 15, w: 184.9, h: 178 },
  "cookie-chocolate": { x: 23, y: 0, w: 173, h: 216.2 },
  "cookie-birthday": { x: 23, y: 16, w: 175.3, h: 177.7 },
  "cookie-oreo": {
    x: 3,
    y: 22,
    w: 207.1,
    h: 166.1,
    iw: 166.1,
    ih: 207.1,
    rotate: -90,
  },
  "cookie-lotus": { x: 28, y: -3, w: 164, h: 205 },
  "cookie-pistachio": { x: 26, y: 0, w: 170, h: 212.6 },
};
const defaultArt = { x: 20, y: 12, w: 181, h: 184 };

function TileArt({ product }) {
  const art = tileArt[product.id] || defaultArt;
  const box = { "--x": art.x, "--y": art.y, "--w": art.w, "--h": art.h };
  if (art.iw === undefined) {
    return (
      <span className="build__tile-art" style={box}>
        <ProductImage
          src={product.image}
          alt=""
          className="build__tile-image"
        />
      </span>
    );
  }
  return (
    <span className="build__tile-art build__tile-art--rotated" style={box}>
      <span
        className="build__tile-art-inner"
        style={{ "--iw": art.iw, "--ih": art.ih, "--r": `${art.rotate}deg` }}
      >
        <ProductImage
          src={product.image}
          alt=""
          className="build__tile-image"
        />
      </span>
    </span>
  );
}

function getTiles(category) {
  const products = productsByCategory[category];
  const order = tileOrder[category];
  if (!order) return products;
  return order
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  );
}

export default function BuildABox() {
  const { addBox } = useCart();
  const [category, setCategory] = useState("cookies");
  const [size, setSize] = useState(6); // how many treats the box holds
  const [box, setBox] = useState({}); // { [productId]: quantity }
  const [message, setMessage] = useState("");
  const sectionRef = useRef(null);
  const summaryRef = useRef(null);
  const [inSection, setInSection] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);

  // Watch whether the section is on screen and whether "Your Box" is fully visible, so the
  // floating box bar shows only while you pick treats and the summary is out of view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const sectionObserver = new IntersectionObserver(([entry]) =>
      setInSection(entry.isIntersecting),
    );
    const summaryObserver = new IntersectionObserver(
      ([entry]) => setSummaryVisible(entry.intersectionRatio > 0.9),
      { threshold: [0, 0.9, 1] },
    );
    sectionObserver.observe(sectionRef.current);
    summaryObserver.observe(summaryRef.current);
    return () => {
      sectionObserver.disconnect();
      summaryObserver.disconnect();
    };
  }, []);

  const count = Object.values(box).reduce((sum, qty) => sum + qty, 0);
  const remaining = size - count;
  const isFull = remaining === 0;
  const lines = allProducts
    .filter((product) => box[product.id] > 0)
    .map((product) => ({ product, quantity: box[product.id] }));
  const total = lines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );

  const setItem = (id, quantity) => {
    setMessage("");
    setBox((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  };

  const showBar = inSection && !summaryVisible && count > 0;

  const handleAddToCart = () => {
    if (!isFull) return;
    addBox(lines);
    setBox({});
    setMessage("Your box was added to the cart!");
  };

  return (
    <section id="build-a-box" className="build" ref={sectionRef}>
      {/* Doodles at their Figma positions (Figma y − 2487) */}
      <div
        className="stage build__decor"
        style={{ "--stage-h": 0 }}
        aria-hidden="true"
      >
        <Fig className="build__cookie" x={-129} y={-76} w={258} h={232}>
          <FigImage src="/images/decor/cookie-doodle-fresh.svg" fit="fill" />
        </Fig>
        <Fig
          className="build__whisk"
          x={1153.96}
          y={79.9}
          w={312.98}
          h={328.7}
          iw={234.94}
          ih={262.381}
          rotate={-20.83}
        >
          <FigImage src="/images/decor/whisk-box.svg" fit="fill" />
        </Fig>
        {/* Rolling pin at the bottom left beside the board (not in the design) */}
        <Fig
          className="build__pin"
          x={10}
          y={620}
          w={268}
          h={179}
          iw={260}
          ih={76.5}
          rotate={-25}
        >
          <FigImage src="/images/decor/rolling-pin-fresh.svg" fit="fill" />
        </Fig>
      </div>

      <div className="stage-container build__inner">
        <SectionTitle
          className="section-title--figma"
          subtitle="Pick your favorites and create your own box!"
        >
          Build a Box
        </SectionTitle>

        <div className="build__board">
          <Tabs
            tabs={tabs}
            active={category}
            onChange={setCategory}
            variant="folder"
            label="Box category"
            idPrefix="build"
          />

          <div className="build__panel">
            <ul
              className="build__tiles"
              id="build-panel"
              role="tabpanel"
              aria-labelledby={`build-tab-${category}`}
            >
              {getTiles(category).map((product) => (
                <li key={product.id} className="build__tile">
                  <TileArt product={product} />
                  <span className="build__tile-name">
                    {tileLabels[product.id] || product.name}
                  </span>
                  <span className="build__tile-price">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    className="build__add"
                    onClick={() =>
                      setItem(product.id, (box[product.id] || 0) + 1)
                    }
                    disabled={remaining <= 0}
                    aria-label={`Add ${product.name} to your box`}
                  >
                    +
                  </button>
                </li>
              ))}
            </ul>

            <aside className="build__side" aria-label="Your box">
              <div className="build__preview">
                <SkeletonImage
                  src="/images/decor/gooey-box.png"
                  alt=""
                  className="build__box-image"
                />
              </div>

              <div className="build__summary" ref={summaryRef}>
                <h3 className="build__summary-title">
                  Your Box{" "}
                  <span className="visually-hidden">
                    ({count} of {size} treats)
                  </span>
                </h3>

                <div
                  className="build__sizes"
                  role="radiogroup"
                  aria-label="Box size"
                >
                  {BOX_SIZES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={size === option}
                      className={`build__size${size === option ? " is-active" : ""}`}
                      onClick={() => {
                        setMessage("");
                        setSize(option);
                      }}
                      disabled={count > option}
                      title={
                        count > option
                          ? `Remove some treats to pick a box of ${option}`
                          : undefined
                      }
                    >
                      <span className="build__size-prefix">Box of </span>
                      {option}
                    </button>
                  ))}
                </div>

                {lines.length === 0 ? (
                  <p className="build__empty">
                    Your box of {size} is empty. Tap “+” on a treat to add it.
                  </p>
                ) : (
                  <ul
                    className="build__lines"
                    tabIndex={0}
                    aria-label="Items in your box"
                  >
                    {lines.map(({ product, quantity }) => (
                      <li key={product.id} className="build__line">
                        <ProductImage
                          src={product.image}
                          alt=""
                          className="build__thumb"
                        />
                        <span className="build__line-name">{product.name}</span>
                        <QuantityStepper
                          size="sm"
                          value={quantity}
                          min={1}
                          max={quantity + remaining}
                          onChange={(next) => setItem(product.id, next)}
                          label={product.name}
                        />
                        <span className="build__line-price">
                          {formatPrice(product.price * quantity)}
                        </span>
                        <button
                          type="button"
                          className="build__trash"
                          onClick={() => setItem(product.id, 0)}
                          aria-label={`Remove ${product.name} from your box`}
                        >
                          <TrashIcon />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="build__total">
                  <span className="build__total-label">Total</span>
                  <span className="build__total-price">
                    {formatPrice(total)}
                  </span>
                </div>

                <Button
                  className="build__cta"
                  onClick={handleAddToCart}
                  disabled={!isFull}
                >
                  Add to Cart
                </Button>
                <p className="build__message" role="status">
                  {message ||
                    (isFull
                      ? `Your box of ${size} is full!`
                      : count > 0
                        ? `Add ${remaining} more to fill your box of ${size}.`
                        : "")}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Floating box bar: your count and total stay in sight while you scroll the tiles */}
      <div
        className={`build__bar${showBar ? " is-visible" : ""}`}
        aria-hidden={!showBar}
      >
        <span className="build__bar-count">
          Your Box: {count} of {size}
        </span>
        <span className="build__bar-total">{formatPrice(total)}</span>
        <button
          type="button"
          className="build__bar-view"
          tabIndex={showBar ? 0 : -1}
          onClick={() =>
            summaryRef.current.scrollIntoView({
              behavior: "smooth",
              block: "center",
            })
          }
        >
          View box
        </button>
        <button
          type="button"
          className="build__bar-add"
          tabIndex={showBar ? 0 : -1}
          onClick={handleAddToCart}
          disabled={!isFull}
        >
          Add to Cart
        </button>
      </div>
    </section>
  );
}
