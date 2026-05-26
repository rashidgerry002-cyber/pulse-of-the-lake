'use client';
import { useState } from 'react';
import { Lock, LogOut } from 'lucide-react';
import AdminPanel from './AdminPanel';

export default function AdminButton() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [showPasswordInput, setShowPasswordInput] = useState(false);

  // Simple password protection (in production, use proper authentication)
  const ADMIN_PASSWORD = 'pulse2024';

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setPassword('');
      setShowPasswordInput(false);
      setIsAdminOpen(true);
    } else {
      alert('Incorrect password');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdminOpen(false);
  };

  const toggleAdmin = () => {
    if (isLoggedIn) {
      setIsAdminOpen(!isAdminOpen);
    } else {
      setShowPasswordInput(!showPasswordInput);
    }
  };

  return (
    <>
      {/* Floating Admin Button */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-3">
        {/* Password Input */}
        {showPasswordInput && !isLoggedIn && (
          <div className="bg-obsidian border border-gold-400/30 rounded-lg p-4 shadow-lg">
            <p className="text-cream text-sm mb-2 font-medium">Admin Access</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Enter password"
              className="w-32 bg-black/50 border border-white/20 rounded px-3 py-1 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold-400 mb-2"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={handleLogin}
                className="flex-1 bg-gold-500 hover:bg-gold-600 text-black text-xs font-semibold py-1 rounded transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => setShowPasswordInput(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-cream text-xs font-semibold py-1 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Main Admin Button */}
        <button
          onClick={toggleAdmin}
          className={`relative p-4 rounded-full shadow-lg transition-all duration-300 group ${
            isLoggedIn
              ? 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700'
              : 'bg-blue-500 hover:bg-blue-600'
          }`}
          title={isLoggedIn ? 'Admin Panel' : 'Admin Access'}
        >
          {isLoggedIn ? (
            <div className="flex items-center gap-2 px-2">
              <Lock size={20} className="text-black" />
              <span className="text-black font-semibold text-sm hidden group-hover:inline">Admin</span>
            </div>
          ) : (
            <Lock size={20} className="text-white" />
          )}

          {/* Status Indicator */}
          {isLoggedIn && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-obsidian animate-pulse" />
          )}
        </button>

        {/* Logout Button (when logged in) */}
        {isLoggedIn && (
          <button
            onClick={handleLogout}
            className="p-3 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-full transition-colors shadow-lg"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        )}
      </div>

      {/* Admin Panel Modal */}
      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </>
  );
}
