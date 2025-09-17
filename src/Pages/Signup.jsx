import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Create your PopX account</h2>
      <form className="space-y-4 mt-4" onSubmit={handleSignup}>
        <input type="text" placeholder="Full Name" required className="w-full p-2 border rounded-lg" />
        <input type="text" placeholder="Phone Number" required className="w-full p-2 border rounded-lg" />
        <input type="email" placeholder="Email Address" required className="w-full p-2 border rounded-lg" />
        <input type="password" placeholder="Password" required className="w-full p-2 border rounded-lg" />
        <input type="text" placeholder="Company Name" className="w-full p-2 border rounded-lg" />

        <div className="flex items-center gap-4">
          <span>Are you an Agency?</span>
          <label className="flex items-center gap-1">
            <input type="radio" name="agency" value="yes" defaultChecked /> Yes
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" name="agency" value="no" /> No
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
