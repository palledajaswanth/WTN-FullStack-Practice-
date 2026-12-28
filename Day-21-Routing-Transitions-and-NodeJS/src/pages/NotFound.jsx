import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
    return (
        <section className="not-found-page">
            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>
                The requested page does not exist.
            </p>

            <Link to="/">
                Return to Home
            </Link>
        </section>
    );
}

export default NotFound;