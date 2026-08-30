import { Link } from "react-router-dom";
import Button from "../components/common/Button";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-soft">
        <div className="text-6xl font-semibold text-indigo-600">404</div>
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link to="/" className="mt-6 inline-block">
          <Button variant="primary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
