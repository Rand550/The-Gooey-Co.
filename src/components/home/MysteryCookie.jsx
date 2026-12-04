import { useState } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { mysteryCookie } from '../../data/products.js';
import Button from '../ui/Button.jsx';
import Fig, { FigImage } from '../ui/Fig.jsx';
import { Spark } from '../ui/SectionTitle.jsx';
import './MysteryCookie.css';

// Positions are Figma pixels from the top of the section (Figma y − 1104).
export default function MysteryCookie() {
  const { addProduct } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addProduct(mysteryCookie);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="mystery">
      <div className="stage mystery__stage" style={{ '--stage-h': 584 }}>
        <div className="mystery__copy">
          <h2 className="mystery__title">
            Mystery{' '}
            <span className="mystery__nowrap">
              Cookie
              <Spark className="mystery__spark" />
            </span>
            <br />
            of the Week
          </h2>
          <p className="mystery__text">
            Every week, we bake up something a little different! A brand-new cookie with a secret flavor, made to
            surprise you with every bite. No spoilers, no sneak peeks, just the same gooey goodness you love with an
            unexpected twist.
          </p>
          <p className="mystery__question">Think you can guess this week’s flavor?</p>
          <div className="mystery__actions">
            <Button onClick={handleAdd}>Add to Cart</Button>
            <span className="mystery__status" role="status">
              {added ? 'Added to your cart!' : ''}
            </span>
          </div>
        </div>

        <div className="mystery__visual" aria-hidden="true">
          <Fig className="mystery__paper" x={843} y={46} w={508} h={449}>
            <FigImage src="/images/decor/paper-pink.png" />
          </Fig>
          <Fig className="mystery__cookie" x={918.95} y={95} w={365} h={328}>
            <FigImage src="/images/decor/cookie-doodle-mystery.svg" fit="fill" />
          </Fig>
          <Fig className="mystery__mark mystery__mark--1" x={842.38} y={26.27} w={67} h={103}>
            <FigImage src="/images/decor/question-1.svg" fit="fill" />
          </Fig>
          <Fig className="mystery__mark mystery__mark--2" x={1250.29} y={438.78} w={76} h={105}>
            <FigImage src="/images/decor/question-2.svg" fit="fill" />
          </Fig>
          <Fig
            className="mystery__pin"
            x={1156}
            y={-35}
            w={212.589}
            h={176.154}
            iw={220.374}
            ih={58.037}
            rotate={35.87}
          >
            <FigImage src="/images/decor/rolling-pin-mystery.svg" fit="fill" />
          </Fig>
          <Fig
            className="mystery__whisk"
            x={739.07}
            y={340.7}
            w={190.06}
            h={202.48}
            iw={165.501}
            ih={180.209}
            rotate={-8.4}
            flipX
          >
            <FigImage src="/images/decor/whisk-mystery.svg" fit="fill" />
          </Fig>
        </div>
      </div>
    </section>
  );
}
