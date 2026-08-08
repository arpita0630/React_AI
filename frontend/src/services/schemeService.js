/**
 * @fileoverview Government Scheme Service (Mock – No Backend)
 *
 * All scheme operations use localStorage data seeded from mockSchemes.js.
 *
 * @module services/schemeService
 */

import { getAllSchemes } from '../data/mockSchemes';

/** Simulate a small network delay */
const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

const PAGE_SIZE = 6;

// ---------------------------------------------------------------------------
// Service Functions
// ---------------------------------------------------------------------------

/**
 * Fetch a paginated, filterable list of government schemes.
 */
export const getSchemes = async (params = {}) => {
  await delay();
  let schemes = getAllSchemes();

  // Free-text search
  if (params.search) {
    const q = params.search.toLowerCase();
    schemes = schemes.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.short_description.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
    );
  }

  // Filter by department
  if (params.department) {
    schemes = schemes.filter((s) =>
      s.department.toLowerCase().includes(params.department.toLowerCase())
    );
  }

  // Filter by state
  if (params.state) {
    schemes = schemes.filter(
      (s) =>
        s.state === 'All India' ||
        s.state.toLowerCase().includes(params.state.toLowerCase())
    );
  }

  // Filter by category
  if (params.category) {
    schemes = schemes.filter((s) =>
      s.category.toLowerCase().includes(params.category.toLowerCase())
    );
  }

  // Paginate
  const page = params.page || 1;
  const total = schemes.length;
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return {
    count: total,
    next: end < total ? page + 1 : null,
    previous: page > 1 ? page - 1 : null,
    results: schemes.slice(start, end),
  };
};

/**
 * Fetch full details for a single government scheme.
 */
export const getScheme = async (id) => {
  await delay();
  const schemes = getAllSchemes();
  const scheme = schemes.find((s) => s.id === Number(id) || s.id === id);
  if (!scheme) {
    const err = new Error('Not found.');
    err.response = { status: 404, data: { detail: 'Scheme not found.' } };
    throw err;
  }
  return scheme;
};

const schemeService = {
  getSchemes,
  getScheme,
};

export default schemeService;
