import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import { Bike, Lock, User, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SignupForm {
  name: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = useState(false);

  /* -------------------- LOGIN STATE -------------------- */

  const [loginForm, setLoginForm] = useState({
    phoneNumber: '',
    password: '',
  });

  /* -------------------- SIGNUP STATE -------------------- */

  const [signupForm, setSignupForm] = useState<SignupForm>({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  /* -------------------- GEOLOCATION HELPER -------------------- */

  const storeLocationInLocalStorage = () => {
    if (!navigator.geolocation) {
      console.warn('Geolocation not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        localStorage.setItem('latitude', String(latitude));
        localStorage.setItem('longitude', String(longitude));

        console.log('Location stored:', latitude, longitude);
      },
      (error) => {
        // User denied or GPS failed — do NOT block app
        console.warn('Geolocation error:', error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  /* -------------------- LOGIN HANDLER -------------------- */

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:1234/deliver/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          phoneNumber: loginForm.phoneNumber,
          password: loginForm.password,
        }),
      });

      const text = await response.text();

      if (!response.ok) {
        toast({
          variant: 'destructive',
          title: 'Login failed',
          description: text || 'Invalid credentials',
        });
        return;
      }

      if(text === true.toString()){
         toast({
        title: 'Login successful',
        description: 'Welcome!',
      });
        // If response is boolean true, redirect to dashboard
        navigate('/dashboard');
        return;
      
      }else{
        navigate('/onboarding');
      }

  
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Login error',
        description: 'Server not reachable. Try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  /* -------------------- SIGNUP HANDLER -------------------- */

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Password mismatch',
        description: 'Passwords do not match.',
      });
      return;
    }

    if (signupForm.password.length < 6) {
      toast({
        variant: 'destructive',
        title: 'Weak password',
        description: 'Password must be at least 6 characters.',
      });
      return;
    }

    if (signupForm.phone.length < 10) {
      toast({
        variant: 'destructive',
        title: 'Invalid phone number',
        description: 'Please enter a valid phone number.',
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:1234/deliver/partialSignUp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: signupForm.name,
          phoneNumber: signupForm.phone,
          password: signupForm.password,
        }),
      });

      const text = await response.text();
      console.log('SIGNUP RAW RESPONSE:', text);

      if (!response.ok) {
        toast({
          variant: 'destructive',
          title: 'Signup failed',
          description: text || 'Unable to create account',
        });
        return;
      }

      toast({
        title: 'Account created',
        description: 'Please login to continue onboarding.',
      });

      setActiveTab('login');

      setSignupForm({
        name: '',
        phone: '',
        password: '',
        confirmPassword: '',
      });

    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Signup error',
        description: 'Server not reachable. Try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    'Flexible working hours',
    'Weekly payments',
    'Earn bonuses & incentives',
    'Insurance coverage',
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Branding */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary p-12 flex-col justify-between">
        <div className="flex items-center gap-3 text-primary-foreground">
          <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
            <Bike className="w-7 h-7" />
          </div>
          <span className="text-2xl font-bold">DeliverEase</span>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-primary-foreground mb-4">
              Join Our Delivery Partner Network
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Be your own boss. Deliver happiness. Earn on your own terms.
            </p>
          </div>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 text-primary-foreground/90">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-primary-foreground/60 text-sm">
          © 2024 DeliverEase. All rights reserved.
        </div>
      </div>

      {/* Right Forms */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">

          {/* Tabs */}
          <div className="grid grid-cols-2 mb-6 border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setActiveTab('login')}
              className={`py-2 text-sm font-medium transition ${
                activeTab === 'login'
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:bg-muted/50'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`py-2 text-sm font-medium transition ${
                activeTab === 'signup'
                  ? 'bg-muted text-foreground'
                  : 'text-muted-foreground hover:bg-muted/50'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* LOGIN FORM */}
          {activeTab === 'login' && (
            <div className="border border-border/50 rounded-xl shadow-lg p-6 space-y-4">
              <h2 className="text-2xl font-semibold">Welcome Back</h2>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="9876543210"
                      value={loginForm.phoneNumber}
                      onChange={(e) =>
                        setLoginForm({ ...loginForm, phoneNumber: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="password"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="••••••••"
                      value={loginForm.password}
                      onChange={(e) =>
                        setLoginForm({ ...loginForm, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gradient-primary py-2 rounded-md text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* SIGNUP FORM */}
          {activeTab === 'signup' && (
            <div className="border border-border/50 rounded-xl shadow-lg p-6 space-y-4">
              <h2 className="text-2xl font-semibold">Create Account</h2>

              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="John Doe"
                      value={signupForm.name}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, name: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="9876543210"
                      value={signupForm.phone}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="password"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="••••••••"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="password"
                      className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
                      placeholder="••••••••"
                      value={signupForm.confirmPassword}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, confirmPassword: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gradient-primary py-2 rounded-md text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isLoading ? 'Creating account...' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
