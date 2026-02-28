import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { UserRole } from '../types';
import { motion } from 'motion/react';
import { GraduationCap, ShieldCheck, UserCircle, LogIn } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(email, role)) {
      setError('Invalid email or role. Try admin@clms.com, cherry@clms.com, or kurt@clms.com');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-[32px] shadow-xl w-full max-w-md border border-black/5"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#5A5A40] rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-[#1a1a1a]">cLMS</h1>
          <p className="text-[#5A5A40]/60 font-serif italic">Your Learning, Simplified</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 transition-all"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5A40] mb-2">Select Role</label>
            <div className="grid grid-cols-3 gap-3">
              {(['admin', 'instructor', 'student'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-3 rounded-xl border text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                    role === r 
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40]' 
                      : 'bg-white text-[#5A5A40] border-black/10 hover:border-[#5A5A40]/40'
                  }`}
                >
                  {r === 'admin' && <ShieldCheck size={18} />}
                  {r === 'instructor' && <UserCircle size={18} />}
                  {r === 'student' && <GraduationCap size={18} />}
                  <span className="capitalize">{r}</span>
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#5A5A40] text-white py-4 rounded-xl font-semibold hover:bg-[#4A4A30] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#5A5A40]/20"
          >
            <LogIn size={20} />
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-black/5 text-center">
          <p className="text-xs text-[#5A5A40]/40">
            Demo Credentials:<br/>
            admin@clms.com | cherry@clms.com | kurt@clms.com
          </p>
        </div>
      </motion.div>
    </div>
  );
};
