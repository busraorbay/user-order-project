export const loadUsersFromStorage = () => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem('users');
  return data ? JSON.parse(data) : null;
};

export const saveUsersToStorage = (users) => {
  localStorage.setItem('users', JSON.stringify(users));
};

export const clearUsersStorage = () => {
  localStorage.removeItem('users');
};
