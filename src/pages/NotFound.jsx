import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Aradığınız sayfa bulunamadı.</p>

      <Link to="/" className="button">
        Ana Sayfaya Dön
      </Link>
    </section>
  );
}

export default NotFound;