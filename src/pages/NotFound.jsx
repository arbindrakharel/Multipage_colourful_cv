import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="card">
            <h2>404 - Page Not Found</h2>
            <p>The page you are trying to open doesn’t exist.</p>
            <Link to="/" className="btn">Go Home</Link>
        </section>
    );
}
