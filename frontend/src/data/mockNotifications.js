/**
 * @fileoverview Mock Notifications Data
 *
 * Pre-seeded notifications for the frontend-only demo.
 * Stored in localStorage under 'govconnect_notifications'.
 */

export const NOTIFICATIONS_KEY = 'govconnect_notifications';

export const defaultNotifications = [
  {
    id: 1,
    title: 'Complaint Status Updated',
    message: 'Your complaint "Pothole on Main Road near City Hospital" has been assigned to the Road Transport department and is now In Progress.',
    type: 'complaint_update',
    related_complaint_id: 1,
    is_read: false,
    created_at: '2024-05-10T14:00:00Z',
  },
  {
    id: 2,
    title: 'New Government Scheme Available',
    message: 'A new scheme "PM SVANidhi – Street Vendor Loan Scheme" matching your profile is now available. Check your eligibility.',
    type: 'scheme',
    related_complaint_id: null,
    is_read: false,
    created_at: '2024-05-09T10:00:00Z',
  },
  {
    id: 3,
    title: 'Complaint Resolved',
    message: 'Your complaint "Garbage Not Collected for 10 Days" has been successfully resolved. We hope the issue is addressed to your satisfaction.',
    type: 'complaint_resolved',
    related_complaint_id: 3,
    is_read: false,
    created_at: '2024-05-05T16:30:00Z',
  },
  {
    id: 4,
    title: 'Complaint Under Review',
    message: 'Your complaint "Water Supply Disruption for 5 Days" is now under review by the Jal Shakti department. Expected resolution: 5-7 days.',
    type: 'complaint_update',
    related_complaint_id: 4,
    is_read: true,
    created_at: '2024-05-08T10:00:00Z',
  },
  {
    id: 5,
    title: 'Document Verification Required',
    message: 'Your Ayushman Bharat scheme application requires additional document verification. Please visit the nearest Health Centre with your Aadhaar card.',
    type: 'action_required',
    related_complaint_id: null,
    is_read: true,
    created_at: '2024-05-06T09:00:00Z',
  },
  {
    id: 6,
    title: 'Welcome to GovConnect!',
    message: 'Thank you for joining GovConnect. You can now file complaints, track their status, and explore government schemes tailored for you.',
    type: 'system',
    related_complaint_id: null,
    is_read: true,
    created_at: '2024-05-01T08:00:00Z',
  },
  {
    id: 7,
    title: 'Pension Disbursement Confirmed',
    message: 'Your complaint regarding pending pension has been actioned. ₹1,500 has been credited to the registered bank account.',
    type: 'complaint_resolved',
    related_complaint_id: 8,
    is_read: false,
    created_at: '2024-05-01T15:00:00Z',
  },
  {
    id: 8,
    title: 'Complaint Rejected',
    message: 'Your complaint "Bus Route Cancelled Without Notice" has been rejected. Reason: Route termination was a scheduled decision due to low ridership. You may appeal within 30 days.',
    type: 'complaint_rejected',
    related_complaint_id: 9,
    is_read: true,
    created_at: '2024-05-06T09:00:00Z',
  },
];

/** Seed notifications into localStorage on first load */
export const initMockNotifications = () => {
  if (!localStorage.getItem(NOTIFICATIONS_KEY)) {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(defaultNotifications));
  }
};

/** Get all notifications from localStorage */
export const getAllNotifications = () => {
  const raw = localStorage.getItem(NOTIFICATIONS_KEY);
  return raw ? JSON.parse(raw) : [];
};

/** Save all notifications to localStorage */
export const saveAllNotifications = (notifications) => {
  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
};
