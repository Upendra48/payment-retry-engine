import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        The requested page does not exist.
      </p>
      <Link to="/" className="inline-block font-heading text-sm text-primary hover:text-primary/80">
        Return to overview
      </Link>
    </div>
  );
}

export default NotFound;
