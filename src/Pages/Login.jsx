import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Sign in to your PopX account</h2>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form className="space-y-4" onSubmit={handleLogin}>
        <div>
          <label className="block text-sm font-medium">Email Address</label>
          <input
            type="email"
            required
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            required
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700"
        >
          Login
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500 text-center">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-purple-600 font-medium">
          Sign up
        </Link>
      </p>
    </div>
  );
}
