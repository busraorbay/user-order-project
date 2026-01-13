'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { getUserData, clearAuth } from '@/lib/auth';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const userData = getUserData();
    setUser(userData);
  }, []);

  const handleLogout = () => {
    clearAuth();
    router.push('/login');
  };

  if (!mounted) {
    return null;
  }

  if (pathname === '/login') {
    return null;
  }

  const isActive = (path) => pathname.startsWith(path);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
     

          <div className="flex items-center space-x-1">
            <Link
              href="/users"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/users')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              Kullanıcılar
            </Link>
            
            <Link
              href="/orders"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/orders')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              Siparişler
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-700 rounded-lg">
                <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm text-gray-200 font-medium">{user.username}</span>
              </div>
            )}
            
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Çıkış
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}