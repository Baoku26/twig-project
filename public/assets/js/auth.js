// Authentication utilities

const AUTH_KEY = "ticketapp_session";

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
function isAuthenticated() {
  const session = localStorage.getItem(AUTH_KEY);
  if (!session) return false;

  try {
    const sessionData = JSON.parse(session);
    return !!(sessionData && sessionData.token);
  } catch (e) {
    console.error("Error parsing session:", e);
    return false;
  }
}

/**
 * Get current session data
 * @returns {object|null}
 */
function getSession() {
  const session = localStorage.getItem(AUTH_KEY);
  if (!session) return null;

  try {
    return JSON.parse(session);
  } catch (e) {
    console.error("Error parsing session:", e);
    return null;
  }
}

/**
 * Get current user data
 * @returns {object|null}
 */
function getCurrentUser() {
  const session = getSession();
  return session ? session.user : null;
}

/**
 * Set authentication session
 * @param {object} userData - User data object
 * @param {string} token - Authentication token
 */
function setSession(userData, token) {
  const session = {
    user: userData,
    token: token,
    timestamp: new Date().toISOString(),
  };

  localStorage.setItem(AUTH_KEY, JSON.stringify(session));
}

/**
 * Clear authentication session
 */
function clearSession() {
  localStorage.removeItem(AUTH_KEY);
}

/**
 * Login user with credentials
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} - Login result
 */
function login(email, password) {
  // Simulate authentication (replace with real API call)
  if (email === "user@example.com" && password === "123456") {
    const userData = {
      id: "1",
      email: email,
      name: "Demo User",
    };
    const token = "demo_token_" + Date.now();

    setSession(userData, token);

    return {
      success: true,
      user: userData,
      message: "Login successful",
    };
  }

  return {
    success: false,
    message: "Invalid credentials",
  };
}

/**
 * Register new user
 * @param {object} userData - User registration data
 * @returns {object} - Registration result
 */
function signup(userData) {
  // Simulate user registration (replace with real API call)
  const { name, email, password } = userData;

  if (!name || !email || !password) {
    return {
      success: false,
      message: "All fields are required",
    };
  }

  const newUser = {
    id: "user_" + Date.now(),
    name: name,
    email: email,
  };
  const token = "token_" + Date.now();

  setSession(newUser, token);

  return {
    success: true,
    user: newUser,
    message: "Account created successfully",
  };
}

/**
 * Logout current user
 */
function logout() {
  clearSession();
}

/**
 * Protect routes - redirect to login if not authenticated
 * @param {string} redirectUrl - URL to redirect to after login
 */
function requireAuth(redirectUrl = "login.html") {
  if (!isAuthenticated()) {
    window.location.href = redirectUrl;
    return false;
  }
  return true;
}

/**
 * Redirect authenticated users away from auth pages
 * @param {string} redirectUrl - URL to redirect to
 */
function redirectIfAuthenticated(redirectUrl = "/dashboard.html") {
  if (isAuthenticated()) {
    window.location.href = redirectUrl;
    return true;
  }
  return false;
}
