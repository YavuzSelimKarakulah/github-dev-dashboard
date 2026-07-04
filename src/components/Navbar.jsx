import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                DevAnalytics
            </Link>


            <div className="nav-links">
                <Link to="/">Ana Sayfa</Link>
                <Link to="/compare">Karşlaştır</Link>
            </div>
        </nav>
    );
}

export default Navbar;