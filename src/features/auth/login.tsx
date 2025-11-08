import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Mail, Lock, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input, Label } from "../../components";
import api from "../../api/api"; // ✅ Import api.ts

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // General API error
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  // Auto-fill email and password from SignUpForm
  useEffect(() => {
    const savedData = localStorage.getItem("signupData");
    if (savedData) {
      const { email, password } = JSON.parse(savedData);
      setEmail(email);
      setPassword(password);
      localStorage.removeItem("signupData"); // optional
    }
  }, []);

  const validateForm = () => {
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setEmailError("Please fill in the field");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Invalid email format");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Please fill in the field");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Minimum 6 characters required");
      valid = false;
    } else {
      setPasswordError("");
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    try {
      // ✅ Use api.ts instead of fetch
      const { data } = await api.post("https://technacallcanadabackend-production.up.railway.app/api/auth/login", { email, password });

      if (!data.success) {
        setError(data.message || "Login failed");
        return;
      }

      // Save user & tokens
      localStorage.setItem("user", JSON.stringify(data.data.user));
      localStorage.setItem("accessToken", data.data.accessToken);
      localStorage.setItem("refreshToken", data.data.refreshToken);

      // Navigate to dashboard or home
      navigate("/");
    } catch (err: any) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Network error, please try again later.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/4 right-1/3 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md sm:max-w-lg md:max-w-xl px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10">
        {/* Premium Card Container */}
        <div className="bg-white/95 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] shadow-2xl border border-white/20 p-6 sm:p-8 md:p-10 lg:p-12 transform transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
          {/* Decorative Top Accent */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full"></div>
          </div>

          {/* Header Section */}
          <div className="mb-8 sm:mb-10 text-center">
            <div className="inline-flex items-center gap-2 mb-5 sm:mb-6 px-5 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-full text-sm sm:text-base font-semibold shadow-lg transform hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm">Technacall Canada</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight tracking-tight">
              Welcome Back
            </h1>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg font-medium">
              Sign in to your account to continue
            </p>
          </div>

            <Form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  Email Address
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base ${
                      emailError 
                        ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-200" 
                        : "border-gray-200 bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    } text-gray-900 placeholder:text-gray-400 focus:outline-none shadow-sm hover:shadow-md`}
                  />
                </div>
                {emailError && (
                  <p className="text-red-500 text-xs sm:text-sm font-medium mt-1.5 flex items-center gap-1.5 transition-opacity duration-200">
                    <span className="w-1 h-1 rounded-full bg-red-500"></span>
                    {emailError}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-500" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className={`w-full px-4 sm:px-5 py-3 sm:py-3.5 pr-12 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base ${
                      passwordError 
                        ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-200" 
                        : "border-gray-200 bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    } text-gray-900 placeholder:text-gray-400 focus:outline-none shadow-sm hover:shadow-md`}
                  />
                  <Button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1.5 hover:bg-gray-100 rounded-lg"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </Button>
                </div>
                {passwordError && (
                  <p className="text-red-500 text-xs sm:text-sm font-medium mt-1.5 flex items-center gap-1.5 transition-opacity duration-200">
                    <span className="w-1 h-1 rounded-full bg-red-500"></span>
                    {passwordError}
                  </p>
                )}
              </div>

              {/* API error */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-3 sm:p-4 transition-opacity duration-200">
                  <p className="text-red-600 text-xs sm:text-sm font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    {error}
                  </p>
                </div>
              )}

              {/* Remember Me & Forgot Password */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-sm sm:text-base pt-1">
                <Label className="flex items-center gap-2.5 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer transition-all duration-200" 
                  />
                  <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">
                    Remember me
                  </span>
                </Label>
                <Link 
                  to="#" 
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200 hover:underline underline-offset-2"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Sign In Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 text-white py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:ring-4 focus:ring-blue-300"
              >
                Sign In
              </Button>
          </Form>

          {/* Divider */}
          <div className="relative my-6 sm:my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs sm:text-sm">
              <span className="px-4 bg-white/95 text-gray-500 font-medium">Or continue with</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm sm:text-base text-gray-600 mt-6 sm:mt-8">
            Don't have an account?{" "}
            <Link 
              to="/SignupForm" 
              className="text-blue-600 hover:text-blue-700 font-bold transition-colors duration-200 hover:underline underline-offset-2"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}