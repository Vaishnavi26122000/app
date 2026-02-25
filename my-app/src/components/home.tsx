import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Mobile friendly base URL
const BASE_URL = `http://${window.location.hostname}:5000`; // backend port

const Home: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email aur password dono daalo");
      return;
    }

    if (!validateEmail(email)) {
      setError("Valid email daalo");
      return;
    }

    try {
      const res = await fetch(
        `${BASE_URL}/${isLogin ? "login" : "register"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();
      console.log("Server Response:", data);

      if (!res.ok) {
        setError(data.message || "Server error");
        return;
      }

      if (isLogin) {
        if (data.token) {
          localStorage.setItem("token", data.token);
        }
        navigate("/dashboard");
      } else {
        alert("Register successful ✅");
        setIsLogin(true);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col">
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4 text-indigo-600 text-center">
            {isLogin ? "Login" : "Register"}
          </h2>
          <p className="text-center mb-6 text-gray-500">
            {isLogin
              ? "Login to access your account and continue your journey."
              : "Register to join our community and get started."}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full border-b-2 px-3 py-2 focus:outline-none focus:ring-1 ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-indigo-500"
              }`}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b-2 border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-500 transition"
            >
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <span
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
              className="text-indigo-600 font-semibold cursor-pointer"
            >
              {isLogin ? "Register" : "Login"}
            </span>
          </p>
        </div>

        <div className="w-full h-64 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80"
            alt="Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;