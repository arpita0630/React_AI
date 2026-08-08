/**
 * @fileoverview Location Service (Mock – No Backend)
 *
 * Returns static Indian states and districts data.
 *
 * @module services/locationService
 */

import { indianStates } from '../utils/helpers';

/** Simulate a small network delay */
const delay = (ms = 150) => new Promise((res) => setTimeout(res, ms));

// Sample districts per state (abbreviated for demo)
const districtsByState = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur'],
  'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Hubli', 'Mangaluru', 'Belagavi', 'Kalaburagi'],
  'Uttar Pradesh': ['Lucknow', 'Agra', 'Kanpur', 'Varanasi', 'Prayagraj', 'Meerut', 'Noida'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
  'West Bengal': ['Kolkata', 'Howrah', 'Asansol', 'Siliguri', 'Durgapur', 'Bardhaman'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
  'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnia'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Rohtak', 'Hisar', 'Karnal'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Nellore', 'Kurnool'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kannur'],
  'Punjab': ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda'],
};

const defaultDistricts = ['District 1', 'District 2', 'District 3', 'District 4', 'District 5'];

/**
 * Fetch all available states.
 */
export const getStates = async () => {
  await delay();
  return indianStates.map((name, i) => ({ id: i + 1, name }));
};

/**
 * Fetch districts for a specific state.
 */
export const getDistricts = async (stateId) => {
  await delay();
  // stateId may be a number index or a state name
  const states = indianStates;
  let stateName = null;

  if (typeof stateId === 'number' || !isNaN(Number(stateId))) {
    stateName = states[Number(stateId) - 1];
  } else {
    stateName = stateId;
  }

  const districts = districtsByState[stateName] || defaultDistricts;
  return districts.map((name, i) => ({ id: i + 1, name, state: stateName }));
};

const locationService = {
  getStates,
  getDistricts,
};

export default locationService;
