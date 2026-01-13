'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TextBox, Button } from 'devextreme-react';
import { login } from '@/lib/api';
import { setAuthToken, setUserData } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      setError('Lütfen kullanıcı adı ve şifre giriniz.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await login(username, password);
      
      setAuthToken(response.token);
      setUserData({ username });
      
      await new Promise(resolve => setTimeout(resolve, 100));
            router.push('/');
      
    } catch (err) {
      console.error('Login hatası:', err);
      setError('Giriş başarısız! Kullanıcı adı veya şifre hatalı.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.event.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
       
          <h2 className="text-3xl font-bold text-gray-900">
            E-Commerce Project
          </h2>
         
        </div>

        <div className="bg-white rounded-xl shadow-xl p-8">
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
              <div className="flex items-center">
                <svg
                  className="h-5 w-5 text-red-500 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-red-800">{error}</span>
              </div>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Kullanıcı Adı
              </label>
              <TextBox
                value={username}
                onValueChanged={(e) => setUsername(e.value)}
                onKeyDown={handleKeyPress}
                placeholder="Kullanıcı adınızı giriniz"
                mode="text"
                stylingMode="outlined"
                height={48}
                showClearButton={true}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Şifre
              </label>
              <TextBox
                value={password}
                onValueChanged={(e) => setPassword(e.value)}
                onKeyDown={handleKeyPress}
                placeholder="Şifrenizi giriniz"
                mode="password"
                stylingMode="outlined"
                height={48}
              />
            </div>

            <div className="pt-2">
              <Button
                text={loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                type="default"
                stylingMode="contained"
                width="100%"
                height={48}
                onClick={handleLogin}
                disabled={loading}
              />
            </div>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500">
                Demo Hesap Bilgileri
              </span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="flex items-start">
              <svg
                className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 mb-2">
                  Test hesabı ile giriş yapabilirsiniz
                </p>
                <div className="text-sm space-y-1">
                  <p className="text-blue-800">
                    <span className="font-semibold">Kullanıcı:</span>{' '}
                    <span className="font-mono bg-white px-2 py-0.5 rounded">
                      mor_2314
                    </span>
                  </p>
                  <p className="text-blue-800">
                    <span className="font-semibold">Şifre:</span>{' '}
                    <span className="font-mono bg-white px-2 py-0.5 rounded">
                      83r5^_
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}