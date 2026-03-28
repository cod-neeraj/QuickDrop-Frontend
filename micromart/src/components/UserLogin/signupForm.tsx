import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Phone, Calendar } from 'lucide-react';
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

// 🔒 Password validation
const validatePassword = (pwd: string) => {
  const minLength = pwd.length >= 8;
  const hasLetter = /[A-Za-z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);

  if (!minLength) return "Password must be at least 8 characters long";
  if (!hasLetter) return "Password must contain at least one letter";
  if (!hasNumber) return "Password must contain at least one number";

  return null;
};

// 📧 Email normalization
const normalizeEmail = (email: string) => {
  return email.trim().toLowerCase();
};

// 📱 Simple phone validation (10 digits example)
const validatePhone = (phone: string) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length < 10) return "Phone number must have at least 10 digits";
  return null;
};

// 👤 Name validation
const validateName = (name: string) => {
  if (name.trim().length < 3) return "Name must be at least 3 characters";
  if (!/^[A-Za-z\s]+$/.test(name.trim())) return "Name must contain only letters";
  return null;
};

// 🎂 Age validation (>= 13)
const validateDOB = (dob: string) => {
  const birth = new Date(dob);
  const today = new Date();
  const age =
    today.getFullYear() -
    birth.getFullYear() -
    (today < new Date(today.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0);

  if (age < 13) return "You must be at least 13 years old";
  return null;
};

const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    emailId: '',
    password: '',
    confirmPassword: '',
    dob: '',
    latitude: null as number | null,
    longitude: null as number | null,
    gender: '',
    role: 'customer',
  });

  const navigate = useNavigate();

  // Generic input handler (with trimming for text fields)
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: typeof value === "string" ? value : value
    }));
  };

  // 📍 Get user location
  useEffect(() => {
    const savedLocation = localStorage.getItem("userLocation");
    if (savedLocation) {
      const { latitude, longitude } = JSON.parse(savedLocation);
      setFormData(prev => ({ ...prev, latitude, longitude }));
      return;
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const locationData = { latitude, longitude, timestamp: Date.now() };
          localStorage.setItem("userLocation", JSON.stringify(locationData));
          setFormData(prev => ({ ...prev, latitude, longitude }));
        },
        () => {
          toast.error("Location permission denied");
        }
      );
    }
  }, []);

  // 🔹 Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ---- Validations ----

    const nameError = validateName(formData.name);
    if (nameError) {
      toast.error(nameError);
      return;
    }

    const phoneError = validatePhone(formData.phoneNumber);
    if (phoneError) {
      toast.error(phoneError);
      return;
    }

    const dobError = validateDOB(formData.dob);
    if (dobError) {
      toast.error(dobError);
      return;
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      toast.error(passwordError);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!formData.gender) {
      toast.error("Please select gender");
      return;
    }

    if (formData.latitude === null || formData.longitude === null) {
      toast.error("Location not available. Please allow location access.");
      return;
    }

    // Normalize critical fields
    const normalizedEmail = normalizeEmail(formData.emailId);
    const cleanedPhone = formData.phoneNumber.replace(/\D/g, '');

    const payload = {
      name: formData.name.trim(),
      phoneNumber: cleanedPhone,
      emailId: normalizedEmail,
      password: formData.password,
      dob: formData.dob,
      latitude: formData.latitude,
      longitude: formData.longitude,
      gender: formData.gender,
      role: formData.role === 'seller' ? 'SELLER' : 'CUSTOMER'
    };

    try {
      const response = await fetch("http://localhost:9090/user/signUp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!data.success) {
        toast.error(data.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully!");
      localStorage.setItem("isLoggedIn", "true");

      if (data.data === "CUSTOMER") {
        navigate("/search");
      } else {
        navigate(`/shopkeeper-dashboard/${cleanedPhone}`);
      }

    } catch (error: any) {
      toast.error(error.message || "Something went wrong during signup");
      console.error("Signup error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Full Name */}
      <div className="space-y-2">
        <label className="font-medium">Full Name</label>
        <div className="relative">
          <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="w-full pl-10 py-2 border rounded-md"
            required
          />
        </div>
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <label className="font-medium">Phone Number</label>
        <div className="relative">
          <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="tel"
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
            className="w-full pl-10 py-2 border rounded-md"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label className="font-medium">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.emailId}
            onChange={(e) => handleInputChange('emailId', e.target.value)}
            className="w-full pl-10 py-2 border rounded-md"
            required
          />
        </div>
      </div>

      {/* DOB */}
      <div className="space-y-2">
        <label className="font-medium">Date of Birth</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="date"
            value={formData.dob}
            onChange={(e) => handleInputChange('dob', e.target.value)}
            className="w-full pl-10 py-2 border rounded-md"
            required
          />
        </div>
      </div>

      {/* Gender */}
      <div className="space-y-2">
        <label className="font-medium">Gender</label>
        <div className="flex space-x-6">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === "male"}
              onChange={(e) => handleInputChange('gender', e.target.value)}
            />
            <span>Male</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === "female"}
              onChange={(e) => handleInputChange('gender', e.target.value)}
            />
            <span>Female</span>
          </label>
        </div>
      </div>

      {/* Role */}
      <div className="space-y-2">
        <label className="font-medium">Role</label>
        <select
          value={formData.role}
          onChange={(e) => handleInputChange('role', e.target.value)}
          className="w-full py-2 px-3 border rounded-md"
        >
          <option value="customer">Customer</option>
          <option value="seller">Seller</option>
        </select>
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label className="font-medium">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="w-full pl-10 pr-10 py-2 border rounded-md"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>

        {/* Live Password Rules */}
        {formData.password && (
          <ul className="text-xs mt-1 space-y-1">
            <li className={formData.password.length >= 8 ? "text-green-600" : "text-red-500"}>
              • At least 8 characters
            </li>
            <li className={/[A-Za-z]/.test(formData.password) ? "text-green-600" : "text-red-500"}>
              • Contains a letter
            </li>
            <li className={/[0-9]/.test(formData.password) ? "text-green-600" : "text-red-500"}>
              • Contains a number
            </li>
          </ul>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <label className="font-medium">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className="w-full pl-10 pr-10 py-2 border rounded-md"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-3"
          >
            {showConfirmPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-md"
      >
        Create Account
      </button>

    </form>
  );
};

export default SignUpForm;
