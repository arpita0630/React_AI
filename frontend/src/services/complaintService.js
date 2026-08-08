/**
 * @fileoverview Complaint Service (Mock – No Backend)
 *
 * All complaint operations use localStorage for persistence.
 * Data is seeded from mockComplaints.js on first load.
 *
 * @module services/complaintService
 */

import {
  getAllComplaints,
  saveAllComplaints,
  mockCategories,
} from '../data/mockComplaints';
import { getCurrentUser } from '../data/mockUsers';
import { departments } from '../utils/helpers';

/** Simulate a small network delay */
const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const PAGE_SIZE = 8;

/**
 * Apply search + filter params to a complaints array.
 */
const applyFilters = (complaints, params = {}) => {
  let result = [...complaints];

  if (params.search) {
    const q = params.search.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q)
    );
  }

  if (params.status) {
    result = result.filter((c) => c.status === params.status);
  }

  if (params.priority) {
    result = result.filter((c) => c.priority === params.priority);
  }

  if (params.category) {
    result = result.filter((c) => c.category === params.category);
  }

  // Sorting
  if (params.ordering) {
    const desc = params.ordering.startsWith('-');
    const field = desc ? params.ordering.slice(1) : params.ordering;
    result.sort((a, b) => {
      const va = a[field] ?? '';
      const vb = b[field] ?? '';
      return desc ? vb.localeCompare(va) : va.localeCompare(vb);
    });
  } else {
    // Default: newest first
    result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  return result;
};

/**
 * Paginate an array and return DRF-style response.
 */
const paginate = (arr, page = 1) => {
  const total = arr.length;
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const results = arr.slice(start, end);
  return {
    count: total,
    next: end < total ? page + 1 : null,
    previous: page > 1 ? page - 1 : null,
    results,
  };
};

// ---------------------------------------------------------------------------
// List Endpoints
// ---------------------------------------------------------------------------

/**
 * Fetch a paginated, filterable list of all complaints.
 */
export const getComplaints = async (params = {}) => {
  await delay();
  const all = getAllComplaints();
  const filtered = applyFilters(all, params);
  return paginate(filtered, params.page || 1);
};

/**
 * Fetch the authenticated user's own complaints.
 */
export const getMyComplaints = async (params = {}) => {
  await delay();
  const user = getCurrentUser();
  const all = getAllComplaints();
  const mine = user
    ? all.filter((c) => c.user_id === user.id)
    : [];
  const filtered = applyFilters(mine, params);
  return paginate(filtered, params.page || 1);
};

// ---------------------------------------------------------------------------
// Detail / CRUD
// ---------------------------------------------------------------------------

/**
 * Fetch a single complaint by ID.
 */
export const getComplaint = async (id) => {
  await delay();
  const all = getAllComplaints();
  const complaint = all.find((c) => c.id === Number(id) || c.id === id);
  if (!complaint) {
    const err = new Error('Not found.');
    err.response = { status: 404, data: { detail: 'Complaint not found.' } };
    throw err;
  }
  return complaint;
};

/**
 * Create a new complaint.
 */
export const createComplaint = async (data) => {
  await delay(400);
  const user = getCurrentUser();
  const all = getAllComplaints();

  const newId = Math.max(0, ...all.map((c) => c.id)) + 1;
  const trackNum = String(newId).padStart(3, '0');

  const newComplaint = {
    id: newId,
    title: data.title || 'Untitled Complaint',
    description: data.description || '',
    category: data.category || 'General',
    status: 'pending',
    priority: data.priority || 'medium',
    state: data.state || '',
    district: data.district || '',
    department: data.department || '',
    user_id: user?.id || 1,
    user_name: user?.full_name || 'Anonymous',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    images: [],
    tracking_id: `GC-2024-${trackNum}`,
    latitude: data.latitude || null,
    longitude: data.longitude || null,
  };

  all.unshift(newComplaint);
  saveAllComplaints(all);
  return newComplaint;
};

/**
 * Partially update an existing complaint.
 */
export const updateComplaint = async (id, data) => {
  await delay(300);
  const all = getAllComplaints();
  const idx = all.findIndex((c) => c.id === Number(id) || c.id === id);
  if (idx === -1) {
    const err = new Error('Not found.');
    err.response = { status: 404, data: { detail: 'Complaint not found.' } };
    throw err;
  }
  all[idx] = { ...all[idx], ...data, updated_at: new Date().toISOString() };
  saveAllComplaints(all);
  return all[idx];
};

/**
 * Delete a complaint.
 */
export const deleteComplaint = async (id) => {
  await delay(300);
  const all = getAllComplaints();
  const idx = all.findIndex((c) => c.id === Number(id) || c.id === id);
  if (idx === -1) {
    const err = new Error('Not found.');
    err.response = { status: 404, data: { detail: 'Complaint not found.' } };
    throw err;
  }
  all.splice(idx, 1);
  saveAllComplaints(all);
  return {};
};

// ---------------------------------------------------------------------------
// Image Upload (Mock)
// ---------------------------------------------------------------------------

/**
 * Mock image upload – returns a fake success response.
 */
export const uploadImages = async (id, _formData) => {
  await delay(600);
  return {
    success: true,
    message: 'Images uploaded successfully (demo mode).',
    images: [],
  };
};

// ---------------------------------------------------------------------------
// Reference Data
// ---------------------------------------------------------------------------

/**
 * Return available complaint categories.
 */
export const getCategories = async () => {
  await delay(100);
  return mockCategories;
};

/**
 * Return available government departments.
 */
export const getDepartments = async () => {
  await delay(100);
  return departments.map((name, i) => ({ id: i + 1, name }));
};

const complaintService = {
  getComplaints,
  getMyComplaints,
  getComplaint,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  uploadImages,
  getCategories,
  getDepartments,
};

export default complaintService;
