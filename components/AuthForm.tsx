
import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Lock,
  User as UserIcon,
  Shield,
  ArrowRight,
  ChevronLeft,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';
import { Role } from '../types';

interface AuthFormProps {
  onLogin: (email: string, password: string) => Promise<boolean>;
  onRegister: (role: Role, email: string, name: string, password: string) => Promise<boolean>;
  onBack: () => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin, onRegister, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let success = false;
      if (isLogin) {
        success = await onLogin(email, password);
        if (!success) setError("Invalid email or password combination.");
      } else {
        if (name.length < 2) {
          setError("Please enter your full name.");
          setLoading(false);
          return;
        }
        success = await onRegister(role, email, name, password);
        if (!success) setError("An account with this email already exists.");
      }
    } catch (err) {
      setError("An unexpected authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full pl-12 pr-12 py-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/20 dark:border-white/10 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-800 dark:text-slate-100 placeholder-slate-500 backdrop-blur-md";

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <div className="max-w-xl w-full glass rounded-[3rem] shadow-2xl overflow-hidden border border-white/30 dark:border-white/10 animate-in fade-in zoom-in duration-500">

        <div className="p-8 pb-4 text-center">
          <button
            onClick={onBack}
            className="absolute top-8 left-8 p-2 hover:bg-white/20 rounded-full transition-colors text-slate-500 dark:text-slate-400"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-200 dark:shadow-none rotate-3">
            <GraduationCap className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
            {isLogin ? 'Sign in to access your intelligent roadmap' : 'Join 50,000+ students architecting their future'}
          </p>
        </div>

        {!isLogin && (
          <div className="px-8 pt-4">
            <div className="flex p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-2xl border border-white/20">
              <button
                onClick={() => setRole('user')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${role === 'user'
                    ? 'bg-white dark:bg-slate-700 shadow-lg text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                  }`}
              >
                <UserIcon className="w-4 h-4" />
                Student
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${role === 'admin'
                    ? 'bg-white dark:bg-slate-700 shadow-lg text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                  }`}
              >
                <Shield className="w-4 h-4" />
                Admin
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 text-rose-600 text-sm font-bold animate-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          {!isLogin && (
            <div className="relative group">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Full Name"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="email"
              required
              placeholder="Email Address"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-gradient-to-r from-indigo-600 to-violet-700 hover:from-indigo-700 hover:to-violet-800 disabled:opacity-50 text-white font-black py-5 rounded-[2rem] shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${loading ? 'cursor-wait animate-pulse' : ''}`}
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              <>
                {isLogin ? 'Sign In Now' : 'Create Account'}
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>

          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isLogin ? "Don't have an account? Create one" : "Already have an account? Log in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
