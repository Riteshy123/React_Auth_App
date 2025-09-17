import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-2xl font-bold">Welcome to PopX</h1>
      <p className="text-gray-500">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="space-y-3">
        <Link
          to="/signup"
          className="block w-full py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700"
        >
          Create Account
        </Link>
        <Link
          to="/login"
          className="block w-full py-3 rounded-lg bg-purple-200 text-purple-800 font-medium hover:bg-purple-300"
        >
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
}
