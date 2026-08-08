/**
 * @fileoverview Authentication Service (Mock – No Backend)
 *
 * All auth operations are handled via localStorage.
 * Demo credentials: demo@govconnect.in / Demo@1234
 *
 * @module services/authService
 */

import {
  initMockUsers,
  getAllUsers,
  saveAllUsers,
  generateToken,
  saveCurrentUser,
  getCurrentUser,
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from '../data/mockUsers';
import { initMockComplaints } from '../data/mockComplaints';
import { initMockSchemes } from '../data/mockSchemes';
import { initMockNotifications } from '../data/mockNotifications';

/** Simulate a small network delay for realism */
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

/** Bootstrap all mock data on first call */
const bootstrap = () => {
  initMockUsers();
  initMockComplaints();
  initMockSchemes();
  initMockNotifications();
};

// ---------------------------------------------------------------------------
// Service Functions
// ---------------------------------------------------------------------------

/**
 * Register a new user account.
 */
export const register = async (data) => {
  bootstrap();
  await delay();

  const users = getAllUsers();

  // Check for duplicate email
  const existing = users.find(
    (u) => u.email.toLowerCase() === data.email.toLowerCase()
  );
  if (existing) {
    const err = new Error('Email already registered.');
    err.response = { data: { detail: 'A user with this email already exists.' } };
    throw err;
  }

  const newUser = {
    id: Date.now(),
    full_name: data.full_name || data.fullName || 'New User',
    email: data.email,
    phone: data.phone || '',
    password: data.password,
    state: data.state || '',
    district: data.district || '',
    date_joined: new Date().toISOString(),
    avatar: null,
    role: 'citizen',
  };

  users.push(newUser);
  saveAllUsers(users);

  // Auto-login after register
  const token = generateToken(newUser.id);
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, `refresh_${token}`);
  saveCurrentUser(newUser);

  return { user: newUser, tokens: { access: token, refresh: `refresh_${token}` } };
};

/**
 * Authenticate a user with email/phone and password.
 */
export const login = async (data) => {
  bootstrap();
  await delay();

  const users = getAllUsers();
  const identifier = data.identifier || data.email || '';
  const password = data.password || '';

  const user = users.find(
    (u) =>
      (u.email.toLowerCase() === identifier.toLowerCase() ||
        u.phone === identifier) &&
      u.password === password
  );

  if (!user) {
    const err = new Error('Invalid credentials.');
    err.response = { data: { detail: 'No active account found with the given credentials.' } };
    throw err;
  }

  const token = generateToken(user.id);
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, `refresh_${token}`);
  saveCurrentUser(user);

  return { user, tokens: { access: token, refresh: `refresh_${token}` } };
};

/**
 * Send OTP to a phone number (mock – always succeeds).
 */
export const sendOTP = async (data) => {
  await delay();
  console.info(`[Mock] OTP sent to ${data.phone}. Use code: 123456`);
  return { success: true, message: 'OTP sent successfully. (Mock code: 123456)' };
};

/**
 * Verify phone OTP and authenticate.
 * Mock: accepts OTP "123456" for any number.
 */
export const verifyOTP = async (data) => {
  bootstrap();
  await delay();

  if (data.otp !== '123456') {
    const err = new Error('Invalid OTP.');
    err.response = { data: { detail: 'Invalid OTP. Please use 123456 for demo.' } };
    throw err;
  }

  const users = getAllUsers();
  const user = users.find((u) => u.phone === data.phone) || users[0];

  const token = generateToken(user.id);
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, `refresh_${token}`);
  saveCurrentUser(user);

  return { user, tokens: { access: token, refresh: `refresh_${token}` } };
};

/**
 * Log the current user out.
 */
export const logout = async () => {
  await delay(100);
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem('govconnect_current_user');
  return { success: true };
};

/**
 * Fetch the authenticated user's profile.
 */
export const getProfile = async () => {
  await delay(200);
  const user = getCurrentUser();
  if (!user) {
    const err = new Error('Not authenticated.');
    err.response = { status: 401, data: { detail: 'Authentication credentials were not provided.' } };
    throw err;
  }
  return user;
};

/**
 * Partially update the authenticated user's profile.
 */
export const updateProfile = async (data) => {
  await delay();
  const user = getCurrentUser();
  if (!user) {
    const err = new Error('Not authenticated.');
    err.response = { status: 401 };
    throw err;
  }

  // Update in the users store as well
  const users = getAllUsers();
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx !== -1) {
    // Don't overwrite password unless explicitly provided
    const updated = { ...users[idx], ...data };
    users[idx] = updated;
    saveAllUsers(users);
    return saveCurrentUser(updated);
  }

  const updatedUser = { ...user, ...data };
  return saveCurrentUser(updatedUser);
};

/**
 * Refresh the access token (mock – always succeeds).
 */
export const refreshToken = async () => {
  await delay(100);
  const user = getCurrentUser();
  if (!user) throw new Error('No session to refresh.');
  const token = generateToken(user.id);
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  return { access: token };
};

const authService = {
  register,
  login,
  sendOTP,
  verifyOTP,
  logout,
  getProfile,
  updateProfile,
  refreshToken,
};

export default authService;
