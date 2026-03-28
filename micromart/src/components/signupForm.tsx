import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Phone, Calendar } from 'lucide-react';
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';
import LoginForm from './loginForm';
import AuthTabs from './UserLogin/authTabs';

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
        gender: '',
        role: 'customer'
    });

    const navigate = useNavigate();

    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        const payload = {
            name: formData.name,
            phoneNumber: formData.phoneNumber,
            emailId: formData.emailId,
            password: formData.password,
            dob: formData.dob,
            gender: formData.gender,
            role: formData.role == 'seller' ? 'SELLER' : 'CUSTOMER'
        };

        try {
            console.log(payload);
            const response = await fetch("http://localhost:9090/user/signUp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
            console.log(response);
            const data = await response.json();
            console.log(data);

            if (data.success) {
                toast.success(data.message || "Signed up successfully");
                <AuthTabs/>

                toast.success(data.message || "Signed successfully");
                return;
            }

            toast.error(data.message || "Something went wrong during signup");

            navigate("/login");

        } catch (error: any) {
            toast.error(error.message || "Something went wrong during signup");
            console.error("Signup error:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Full Name */}
            <div className="space-y-2">
                <label htmlFor="name" className="text-ecommerce-primary font-medium">Full Name</label>
                <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full pl-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
                <label htmlFor="phoneNumber" className="text-ecommerce-primary font-medium">Phone Number</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="phoneNumber"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        className="w-full pl-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
                <label htmlFor="signupEmail" className="text-ecommerce-primary font-medium">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="signupEmail"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.emailId}
                        onChange={(e) => handleInputChange('emailId', e.target.value)}
                        className="w-full pl-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                </div>
            </div>

            {/* DOB */}
            <div className="space-y-2">
                <label htmlFor="dob" className="text-ecommerce-primary font-medium">Date of Birth</label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="dob"
                        type="date"
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                        className="w-full pl-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
                <label className="text-ecommerce-primary font-medium">Gender</label>
                <div className="flex space-x-6">
                    <label className="flex items-center space-x-2">
                        <input
                            type="radio"
                            name="gender"
                            value="male"
                            checked={formData.gender === "male"}
                            onChange={(e) => handleInputChange('gender', e.target.value)}
                            required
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
                            required
                        />
                        <span>Female</span>
                    </label>
                </div>
            </div>

            {/* Role */}
            <div className="space-y-2">
                <label htmlFor="role" className="text-ecommerce-primary font-medium">Role</label>
                <select
                    id="role"
                    value={formData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className="w-full py-2 px-3 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                >
                    <option value="customer">Customer</option>
                    <option value="seller">Seller</option>
                </select>
            </div>

            {/* Password */}
            <div className="space-y-2">
                <label htmlFor="signupPassword" className="text-ecommerce-primary font-medium">Password</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="signupPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="w-full pl-10 pr-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-ecommerce-secondary hover:text-ecommerce-primary transition-colors"
                    >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-ecommerce-primary font-medium">Confirm Password</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-ecommerce-secondary" />
                    <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="w-full pl-10 pr-10 py-2 border border-ecommerce-secondary/30 rounded-md focus:outline-none focus:ring-2 focus:ring-ecommerce-primary/20"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 text-ecommerce-secondary hover:text-ecommerce-primary transition-colors"
                    >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                </div>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="w-full bg-ecommerce-primary hover:bg-ecommerce-secondary text-white font-medium py-3 rounded-md transition-transform duration-200 hover:scale-[1.02]"
            >
                Create Account
            </button>
        </form>
    );
};

export default SignUpForm;
