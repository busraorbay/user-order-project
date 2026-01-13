import Cookies from 'js-cookie';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export const setAuthToken = (token) => {
  Cookies.set(TOKEN_KEY, token, { expires: 7 });
};

export const getAuthToken = () => {
  return Cookies.get(TOKEN_KEY);
};

export const setUserData = (user) => {
  Cookies.set(USER_KEY, JSON.stringify(user), { expires: 7 });
};

export const getUserData = () => {
  const userData = Cookies.get(USER_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const clearAuth = () => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(USER_KEY);
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};