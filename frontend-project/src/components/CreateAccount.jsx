import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  Eye,
  EyeOff,
  Warehouse,
} from "lucide-react";

import api from "../services/api";

function CreateAccount() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  /* ==========================
     HANDLE INPUT CHANGE (CLEANER)
  ========================== */

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* ==========================
     SUBMIT (PROFESSIONAL FIXED)
  ========================== */

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // validation
    if (!form.username || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/register", {
        username: form.username.trim(),
        password: form.password,
      });

      if (res.data?.success) {
        setForm({
          username: "",
          password: "",
          confirmPassword: "",
        });

        alert("Account created successfully!");

        navigate("/login");
      } else {
        setError(res.data?.message || "Registration failed");
      }

    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Registration failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-700 via-emerald-600 to-teal-500 flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        {/* ================= LEFT PANEL ================= */}
        <div className="hidden md:flex flex-col justify-center items-center bg-slate-900 text-white p-10">

          <Warehouse size={80} className="text-green-400" />

          <h1 className="text-4xl font-bold mt-4">
            SupplyNet Ltd
          </h1>

          <p className="mt-4 text-center text-slate-300">
            Supply Chain Management System
          </p>

          <p className="mt-3 text-center text-slate-400">
            Create your account and start managing suppliers,
            shipments, deliveries and reports.
          </p>

        </div>

        {/* ================= RIGHT PANEL ================= */}
        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-center">
            Create Account
          </h2>

          <p className="text-center text-slate-500 mt-2 mb-8">
            Register to continue
          </p>

          {/* ERROR */}
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">

            {/* USERNAME */}
            <input
              type="text"
              name="username"
              placeholder="Username"
              required
              value={form.username}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {/* PASSWORD */}
            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                value={form.password}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg pr-12 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
                aria-label="toggle password visibility"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="relative">

              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg pr-12 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
                aria-label="toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center items-center gap-2 p-3 rounded-lg font-semibold text-white transition ${
                loading
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              <UserPlus size={18} />

              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          {/* LOGIN LINK */}
          <p className="text-center mt-6 text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default CreateAccount;