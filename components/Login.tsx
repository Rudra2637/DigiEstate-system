import React, { useState } from 'react';
import Logo from './Logo';
import { CloseIcon } from './icons';

interface LoginProps {
  onLogin: (username: string) => void;
  onClose: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock authentication: In a real app, this would be an API call.
    if ((username === 'test' && password === 'password') || (username.toLowerCase() === 'admin' && password === 'admin')) {
      onLogin(username);
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md p-8 space-y-8 bg-[#234C6A] rounded-2xl shadow-2xl border border-[#4A6E8A] animate-scaleIn">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
            <CloseIcon className="h-6 w-6" />
        </button>
        <div className="text-center">
            <Logo className="w-40 h-auto mx-auto mb-4" />
            <p className="text-slate-400">Welcome! Please sign in to continue.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="username"
              className="text-sm font-bold text-slate-300 block mb-2"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 bg-[#1B3C53] border border-[#4A6E8A] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#636CCB]"
              placeholder="Enter 'test' or 'admin'"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-bold text-slate-300 block mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-[#1B3C53] border border-[#4A6E8A] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#636CCB]"
              placeholder="Enter 'password' or 'admin'"
            />
          </div>

          {error && <p className="text-sm text-red-400 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 font-semibold text-white bg-gradient-to-br from-[#636CCB] to-[#4c54a1] rounded-lg hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
            >
              Sign In
            </button>
          </div>
           <p className="text-xs text-center text-slate-400">
              For demo purposes, the "Sign Up" button opens this login modal.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;