import Button from '../components/ui/Button.jsx';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="not-found__emoji" aria-hidden="true">
          🍪
        </p>
        <h1 className="not-found__title">Oops, crumbs!</h1>
        <p className="not-found__text">We couldn’t find that page. Maybe someone ate it?</p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}
