import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold text-white">Page not found</h1>
      <p className="text-sm text-zinc-400">
        The requested page does not exist.
      </p>
      <Link to="/" className="inline-block text-sm text-blue-400 hover:text-blue-300">
        Return to overview
      </Link>
    </div>
  );
}

export default NotFound;
