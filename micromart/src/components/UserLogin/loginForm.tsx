import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { toast } from "react-hot-toast";
import { useNavigate } from 'react-router-dom';
import { checkLogin } from '../../auth/checkLogin';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  // Forgot password states
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const navigate = useNavigate();

  // 🔹 Login Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:9090/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ phoneNumber, password }),
      });

      const data = await response.json();

      if (!data.success) {
        toast.error(data.message || "Invalid credentials");
        return;
      }

      toast.success("Login successful!");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("phoneNumber", phoneNumber);

      if (data.data === "CUSTOMER") {
        localStorage.setItem("role", "customer");
        navigate("/search");
      } else {
        localStorage.setItem("role", "shopkeeper");
        navigate(`/shopkeeper-dashboard/${phoneNumber}`);
      }

      setIsLoggedIn(true);

    } catch (error: any) {
      toast.error(error.message || "Something went wrong during login");
    }
  };

  // 🔹 Send OTP
  const handleSendOtp = async () => {
    try {
      const response = await fetch("http://localhost:9090/user/forgotPassword/1", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to send OTP");
        return;
      }

      toast.success("OTP sent!");
      setOtpSent(true);

    } catch {
      toast.error("Error sending OTP");
    }
  };

  // 🔹 Verify OTP
  const handleVerifyOtp = async () => {
    try {
      const response = await fetch(`http://localhost:9090/user/verify-OTP/${otp}/1`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Invalid OTP");
        return;
      }

      toast.success("OTP verified");
      setOtpVerified(true);

    } catch {
      toast.error("Error verifying OTP");
    }
  };

  // 🔹 Reset Password
  const handleResetPassword = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9090/user/changePassword/${newPassword}/1`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to reset password");
        return;
      }

      toast.success("Password reset successful!");

      // Reset state
      setIsForgotPassword(false);
      setOtpSent(false);
      setOtpVerified(false);
      setOtp('');
      setNewPassword('');
      setConfirmPassword('');

    } catch {
      toast.error("Error resetting password");
    }
  };

  // 🔹 Check already logged in
  useEffect(() => {
    const verify = async () => {
      const result = await checkLogin(phoneNumber);
      setIsLoggedIn(!!result);
    };
    verify();
  }, []);

  return (
    <>
      {!isForgotPassword ? (
        // ================= LOGIN FORM =================
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Phone */}
          <div className="space-y-2">
            <label className="block font-medium">Phone Number</label>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="block font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-10 py-2 border rounded-md"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center">
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => setIsForgotPassword(true)}
              className="text-sm text-blue-600"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-md"
          >
            Sign In
          </button>
        </form>
      ) : (
        // ================= FORGOT PASSWORD =================
        <div className="space-y-4 border p-6 rounded-lg">

          <h2 className="text-lg font-semibold">Reset Password</h2>

          {!otpSent && (
            <>
              <input
                type="email"
                placeholder="Enter registered email"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
              <button
                onClick={handleSendOtp}
                className="w-full bg-blue-600 text-white py-2 rounded-md"
              >
                Send OTP
              </button>
            </>
          )}

          {otpSent && !otpVerified && (
            <>
              <input
                type="text"
                maxLength={6}
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-center tracking-widest"
              />
              <button
                onClick={handleVerifyOtp}
                className="w-full bg-green-600 text-white py-2 rounded-md"
              >
                Verify OTP
              </button>
            </>
          )}

          {otpVerified && (
            <>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />

              <button
                onClick={handleResetPassword}
                className="w-full bg-green-600 text-white py-2 rounded-md"
              >
                Save Password
              </button>
            </>
          )}

          <button
            onClick={() => {
              setIsForgotPassword(false);
              setOtpSent(false);
              setOtpVerified(false);
              setOtp('');
              setNewPassword('');
              setConfirmPassword('');
            }}
            className="text-sm text-gray-500"
          >
            Back to Login
          </button>

        </div>
      )}
    </>
  );
};

export default LoginForm;
