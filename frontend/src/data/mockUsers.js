/**
 * @fileoverview Mock Users Data
 *
 * Pre-seeded user accounts for the frontend-only demo.
 * On first app load, these users are seeded into localStorage.
 *
 * Demo credentials:
 *   Email:    demo@govconnect.in
 *   Password: Demo@1234
 */

export const STORAGE_KEY = 'govconnect_users';
export const CURRENT_USER_KEY = 'govconnect_current_user';
export const ACCESS_TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';

/** Default seeded users */
export const defaultUsers = [
  {
    id: 1,
    full_name: 'Rahul Kumar',
    email: 'demo@govconnect.in',
    phone: '9876543210',
    password: 'Demo@1234',
    state: 'Maharashtra',
    district: 'Mumbai',
    date_joined: '2024-01-15T10:00:00Z',
    avatar: null,
    role: 'citizen',
  },
  {
    id: 2,
    full_name: 'Priya Sharma',
    email: 'priya@govconnect.in',
    phone: '9123456789',
    password: 'Priya@1234',
    state: 'Delhi',
    district: 'New Delhi',
    date_joined: '2024-02-20T09:00:00Z',
    avatar: null,
    role: 'citizen',
  },
];

/**
 * Initialize localStorage with default users on first load.
 */
export const initMockUsers = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
  }
};

/** Get all users from localStorage */
export const getAllUsers = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

/** Save all users to localStorage */
export const saveAllUsers = (users) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

/** Generate a fake JWT-like token */
export const generateToken = (userId) =>
  `mock_token_${userId}_${Date.now()}`;

/** Get the currently logged-in user from localStorage */
export const getCurrentUser = () => {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

/** Save the currently logged-in user to localStorage */
export const saveCurrentUser = (user) => {
  // Strip password before saving to "current user" slot
  const { password: _pw, ...safeUser } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
  return safeUser;
};
