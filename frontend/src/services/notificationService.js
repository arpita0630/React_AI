/**
 * @fileoverview Notification Service (Mock – No Backend)
 *
 * All notification operations use localStorage data seeded from mockNotifications.js.
 *
 * @module services/notificationService
 */

import {
  getAllNotifications,
  saveAllNotifications,
} from '../data/mockNotifications';

/** Simulate a small network delay */
const delay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

// ---------------------------------------------------------------------------
// Service Functions
// ---------------------------------------------------------------------------

/**
 * Fetch all notifications for the authenticated user.
 */
export const getNotifications = async () => {
  await delay();
  const notifications = getAllNotifications();
  // Newest first
  return [...notifications].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
};

/**
 * Fetch only unread notifications.
 */
export const getUnread = async () => {
  await delay();
  const notifications = getAllNotifications();
  return notifications.filter((n) => !n.is_read);
};

/**
 * Fetch the count of unread notifications.
 */
export const getUnreadCount = async () => {
  await delay(100);
  const notifications = getAllNotifications();
  const count = notifications.filter((n) => !n.is_read).length;
  return { count };
};

/**
 * Mark a single notification as read.
 */
export const markAsRead = async (id) => {
  await delay();
  const notifications = getAllNotifications();
  const idx = notifications.findIndex(
    (n) => n.id === Number(id) || n.id === id
  );
  if (idx !== -1) {
    notifications[idx] = { ...notifications[idx], is_read: true };
    saveAllNotifications(notifications);
    return notifications[idx];
  }
  return null;
};

/**
 * Mark all notifications as read.
 */
export const markAllAsRead = async () => {
  await delay();
  const notifications = getAllNotifications().map((n) => ({
    ...n,
    is_read: true,
  }));
  saveAllNotifications(notifications);
  return { success: true, updated: notifications.length };
};

const notificationService = {
  getNotifications,
  getUnread,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
};

export default notificationService;
