import { Link } from "react-router-dom";
import { AlertTriangle, Home } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100 px-4">

      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-md w-full text-center">

        <div className="flex justify-center mb-4">
          <AlertTriangle
            size={80}
            className="text-red-500"
          />
        </div>

        <h1 className="text-7xl font-bold text-slate-800">
          404
        </h1>

        <h2 className="text-2xl font-semibold mt-4 text-slate-700">
          Page Not Found
        </h2>

        <p className="text-slate-500 mt-3">
          The page you are looking for does not exist
          or has been moved.
        </p>

        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <Home size={18} />
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default NotFound;