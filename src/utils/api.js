/**
 * API utility functions for the Hotel Booking System.
 * Encapsulates all interactions with the dummyjson.com endpoints.
 */

const BASE_URL = 'https://dummyjson.com';

/**
 * Test Route
 * Check if the internet/API connection is working.
 * Method: GET
 * 
 * @returns {Promise<{ status: string, method: string }>}
 */
export async function testConnection() {
  try {
    const res = await fetch(`${BASE_URL}/test`);
    if (!res.ok) {
      throw new Error(`API test failed with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in testConnection:', error);
    throw error;
  }
}

/**
 * IP Address
 * Fetch the client's current IP address and user agent.
 * Method: GET
 * 
 * @returns {Promise<{ ip: string, userAgent: string }>}
 */
export async function getClientIp() {
  try {
    const res = await fetch(`${BASE_URL}/ip`);
    if (!res.ok) {
      throw new Error(`IP fetch failed with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in getClientIp:', error);
    throw error;
  }
}

/**
 * Get Members
 * Fetch lists of users with optional limit and delay search parameters.
 * Method: GET
 * 
 * @param {object} options
 * @param {number} [options.limit] - Limit the number of users returned
 * @param {number} [options.delay] - Simulate network latency in milliseconds
 * @returns {Promise<{ users: Array, total: number, skip: number, limit: number }>}
 */
export async function getMembers({ limit = 4, delay = 800 } = {}) {
  try {
    const url = new URL(`${BASE_URL}/users`);
    if (limit !== undefined) url.searchParams.set('limit', limit);
    if (delay !== undefined) url.searchParams.set('delay', delay);

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`Failed to fetch members with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in getMembers:', error);
    throw error;
  }
}

/**
 * Get Quotes
 * Fetch a list of quotes (used for testimonials) with optional limit and delay.
 * Method: GET
 * 
 * @param {object} options
 * @param {number} [options.limit] - Limit the number of quotes returned
 * @param {number} [options.delay] - Simulate network latency in milliseconds
 * @returns {Promise<{ quotes: Array, total: number, skip: number, limit: number }>}
 */
export async function getQuotes({ limit = 3, delay = 1000 } = {}) {
  try {
    const url = new URL(`${BASE_URL}/quotes`);
    if (limit !== undefined) url.searchParams.set('limit', limit);
    if (delay !== undefined) url.searchParams.set('delay', delay);

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`Failed to fetch quotes with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in getQuotes:', error);
    throw error;
  }
}

/**
 * Get User By ID
 * Fetch details of a single user by their ID.
 * Method: GET
 * 
 * @param {number|string} id - The ID of the user
 * @param {object} options
 * @param {number} [options.delay] - Simulate network latency in milliseconds
 * @returns {Promise<object>}
 */
export async function getUserById(id, { delay = 1000 } = {}) {
  try {
    const url = new URL(`${BASE_URL}/users/${id}`);
    if (delay !== undefined) url.searchParams.set('delay', delay);

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`Failed to fetch user ${id} with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error(`Error in getUserById for ID ${id}:`, error);
    throw error;
  }
}

/**
 * Authenticate User
 * POST credentials to obtain a Bearer access token.
 * Method: POST
 * 
 * @param {string} username 
 * @param {string} password 
 * @returns {Promise<{ accessToken: string, ... }>}
 */
export async function login(username, password) {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) {
      throw new Error(`Authentication failed with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in login API:', error);
    throw error;
  }
}

/**
 * Fetch Authorized Resource (details of the authenticated user)
 * Method: GET
 * 
 * @param {string} token - Bearer JWT access token
 * @returns {Promise<object>}
 */
export async function getAuthUser(token) {
  try {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    if (!res.ok) {
      throw new Error(`Auth request failed with status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error in getAuthUser:', error);
    throw error;
  }
}

/**
 * Fetch Resources with Pagination and Field Selection
 * Method: GET
 * 
 * @param {string} resource - e.g. 'users', 'quotes'
 * @param {object} options
 * @param {number} [options.limit]
 * @param {number} [options.skip]
 * @param {string[]} [options.select] - Array of fields to select
 * @param {number} [options.delay] - Simulate delay in milliseconds
 * @returns {Promise<object>}
 */
export async function getResource(resource, { limit, skip, select, delay } = {}) {
  try {
    const url = new URL(`${BASE_URL}/${resource}`);
    if (limit !== undefined) url.searchParams.set('limit', limit);
    if (skip !== undefined) url.searchParams.set('skip', skip);
    if (select && select.length > 0) {
      url.searchParams.set('select', select.join(','));
    }
    if (delay !== undefined) url.searchParams.set('delay', delay);

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`Failed to fetch resource ${resource}: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error(`Error fetching resource ${resource}:`, error);
    throw error;
  }
}
