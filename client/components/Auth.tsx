
import React, { useState } from 'react';

import { Logo } from './Logo.tsx';

interface AuthProps {
  onAuthSuccess: (user: any) => void;
  initialView?: 'login' | 'signup';
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, initialView = 'login' }) => {
  const [view, setView] = useState<'login' | 'signup'>(initialView);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', username: '', phone: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPasswordError, setIsPasswordError] = useState(false);
  const [resetFlow, setResetFlow] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate API delay
    setTimeout(() => {
      try {
        const storedUsers = JSON.parse(localStorage.getItem('vibeflow_users') || '[]');

        if (resetFlow) {
          // Handle Password Reset
          const updatedUsers = storedUsers.map((u: any) => {
            const identifier = formData.email.toLowerCase();
            if (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier || u.phone === identifier) {
              return { ...u, password: formData.password };
            }
            return u;
          });
          localStorage.setItem('vibeflow_users', JSON.stringify(updatedUsers));
          alert("Password updated successfully! Please Sign In.");
          setResetFlow(false);
          setFormData({ ...formData, password: '' });
          setIsLoading(false);
          return;
        }

        if (view === 'signup') {
          // Check if user exists
          if (storedUsers.some((u: any) => u.email === formData.email || u.username === formData.username)) {
            throw new Error("User already exists with this email or username.");
          }

          // Special Password Check
          const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
          if (!specialCharRegex.test(formData.password)) {
            throw new Error("Password must contain at least one special character (!@#$%^&*).");
          }

          const names = formData.name.split(' ');
          const newUser = {
            firstName: names[0] || 'User',
            lastName: names.slice(1).join(' ') || '',
            username: formData.username || formData.name.toLowerCase().replace(/\s/g, '_'),
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            avatar: `https://ui-avatars.com/api/?name=${formData.name}&background=random`,
            theme: 'dark'
          };

          localStorage.setItem('vibeflow_users', JSON.stringify([...storedUsers, newUser]));
          onAuthSuccess(newUser);
        } else {
          // Login
          const user = storedUsers.find((u: any) =>
            u.email === formData.email || u.username === formData.email || u.phone === formData.email
          );

          if (!user) {
            throw new Error("No account found with this email, username, or phone.");
          }

          if (user.password !== formData.password) {
            setIsPasswordError(true);
            throw new Error("Incorrect password.");
          }

          onAuthSuccess(user);
        }
      } catch (err: any) {
        setError(err.message);
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  return (
    <div className="w-full max-w-[440px] mx-auto relative z-10 animate-in fade-in zoom-in duration-700">
      <div className="glass p-12 rounded-[3.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)] border border-white/10 relative overflow-hidden group">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-white/5 blur-[100px] rounded-full group-hover:bg-white/10 transition-all duration-1000" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-48 h-48 bg-white/5 blur-[100px] rounded-full group-hover:bg-white/10 transition-all duration-1000" />

        <div className="text-center mb-12 relative z-10">
          <div className="inline-flex mb-8 scale-100 group-hover:scale-110 transition-transform duration-700">
            <Logo className="w-24 h-24" />
          </div>
          <h2 className="text-5xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            {view === 'login' ? 'Welcome' : 'Join'}
          </h2>
          <p className="text-white/40 font-medium tracking-wide text-lg">
            {view === 'login' ? 'Continue your rhythm.' : 'Save your soul vibes.'}
          </p>
        </div>

        {error && (
          <div className="mb-8 p-5 bg-red-500/10 border border-red-500/20 rounded-[2rem] text-red-300 text-sm font-bold text-center">
            <p className="animate-pulse mb-2">{error}</p>
            {isPasswordError && !resetFlow && (
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-red-500/10">
                <button
                  onClick={() => {
                    setResetFlow(true);
                    setError(null);
                  }}
                  className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-all bg-white/5 py-2 rounded-xl"
                >
                  Change Password
                </button>
                <button
                  onClick={() => {
                    alert("OTP sent to your registered phone number!");
                    setIsPasswordError(false);
                    setError("Enter OTP received on phone (Simulated)");
                  }}
                  className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white transition-all bg-white/5 py-2 rounded-xl"
                >
                  Login with Phone Number
                </button>
              </div>
            )}
          </div>
        )}

        <div className="relative z-10 text-center mb-6">
          {resetFlow && (
            <h3 className="text-xl font-bold text-white mb-2">Reset Password</h3>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {view === 'signup' && (
            <input
              required
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium"
            />
          )}

          <input
            required
            type="text"
            name="email"
            placeholder={view === 'login' ? "Email, Username or Phone" : "Email Address"}
            value={formData.email}
            onChange={handleInputChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium"
          />

          {view === 'signup' && (
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium"
              />
            </div>
          )}

          <input
            required
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium"
          />

          <div className="pt-8">
            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-white text-black font-black py-5 rounded-[2rem] shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3 group/btn"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em] text-xs">
                    {resetFlow ? 'Update Password' : (view === 'login' ? 'Sign In' : 'Create Account')}
                  </span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </>
              )}
            </button>
            {resetFlow && (
              <button
                type="button"
                onClick={() => {
                  setResetFlow(false);
                  setError(null);
                  setIsPasswordError(false);
                }}
                className="w-full mt-4 text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-all"
              >
                Back to Login
              </button>
            )}
          </div>
        </form>

        {!resetFlow && (
          <div className="mt-12 text-center relative z-10">
            <button
              onClick={() => {
                setView(view === 'login' ? 'signup' : 'login');
                setError(null);
                setIsPasswordError(false);
              }}
              className="text-white/40 hover:text-white transition-all text-xs font-bold tracking-widest uppercase group/toggle"
            >
              {view === 'login' ? (
                <>New here? <span className="text-white underline underline-offset-8 decoration-white/20 hover:decoration-white/50 transition-all ml-1">Sign Up</span></>
              ) : (
                <>Member? <span className="text-white underline underline-offset-8 decoration-white/20 hover:decoration-white/50 transition-all ml-1">Login</span></>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
