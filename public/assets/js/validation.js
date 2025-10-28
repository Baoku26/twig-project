// Form validation utilities

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Validation result with isValid and message
 */
function validatePassword(password) {
  if (!password) {
    return { isValid: false, message: "Password is required" };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      message: "Password must be at least 6 characters",
    };
  }

  return { isValid: true, message: "" };
}

/**
 * Validate ticket title
 * @param {string} title - Title to validate
 * @returns {object} - Validation result
 */
function validateTicketTitle(title) {
  if (!title || title.trim() === "") {
    return { isValid: false, message: "Title is required" };
  }

  if (title.trim().length < 3) {
    return { isValid: false, message: "Title must be at least 3 characters" };
  }

  if (title.length > 100) {
    return {
      isValid: false,
      message: "Title must be less than 100 characters",
    };
  }

  return { isValid: true, message: "" };
}

/**
 * Validate ticket description
 * @param {string} description - Description to validate
 * @returns {object} - Validation result
 */
function validateTicketDescription(description) {
  if (!description) {
    return { isValid: true, message: "" }; // Description is optional
  }

  if (description.length > 300) {
    return {
      isValid: false,
      message: "Description must be less than 300 characters",
    };
  }

  return { isValid: true, message: "" };
}

/**
 * Validate ticket status
 * @param {string} status - Status to validate
 * @returns {object} - Validation result
 */
function validateTicketStatus(status) {
  const validStatuses = ["open", "in_progress", "closed"];

  if (!status) {
    return { isValid: false, message: "Status is required" };
  }

  if (!validStatuses.includes(status)) {
    return { isValid: false, message: "Invalid status value" };
  }

  return { isValid: true, message: "" };
}

/**
 * Validate entire ticket form
 * @param {object} ticketData - Ticket data to validate
 * @returns {object} - Validation result with isValid and errors object
 */
function validateTicketForm(ticketData) {
  const errors = {};
  let isValid = true;

  // Validate title
  const titleValidation = validateTicketTitle(ticketData.title);
  if (!titleValidation.isValid) {
    errors.title = titleValidation.message;
    isValid = false;
  }

  // Validate status
  const statusValidation = validateTicketStatus(ticketData.status);
  if (!statusValidation.isValid) {
    errors.status = statusValidation.message;
    isValid = false;
  }

  // Validate description (optional)
  const descriptionValidation = validateTicketDescription(
    ticketData.description
  );
  if (!descriptionValidation.isValid) {
    errors.description = descriptionValidation.message;
    isValid = false;
  }

  return { isValid, errors };
}

/**
 * Validate login form
 * @param {object} formData - Form data to validate
 * @returns {object} - Validation result
 */
function validateLoginForm(formData) {
  const errors = {};
  let isValid = true;

  // Validate email
  if (!formData.email) {
    errors.email = "Email is required";
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid email address";
    isValid = false;
  }

  // Validate password
  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.message;
    isValid = false;
  }

  return { isValid, errors };
}

/**
 * Validate signup form
 * @param {object} formData - Form data to validate
 * @returns {object} - Validation result
 */
function validateSignupForm(formData) {
  const errors = {};
  let isValid = true;

  // Validate name
  if (!formData.name || formData.name.trim() === "") {
    errors.name = "Name is required";
    isValid = false;
  } else if (formData.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
    isValid = false;
  }

  // Validate email
  if (!formData.email) {
    errors.email = "Email is required";
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid email address";
    isValid = false;
  }

  // Validate password
  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.message;
    isValid = false;
  }

  // Validate password confirmation
  if (!formData.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
    isValid = false;
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
    isValid = false;
  }

  // Validate terms acceptance
  if (!formData.terms) {
    errors.terms = "You must agree to the terms and conditions";
    isValid = false;
  }

  return { isValid, errors };
}

/**
 * Sanitize HTML to prevent XSS
 * @param {string} text - Text to sanitize
 * @returns {string} - Sanitized text
 */
function sanitizeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Escape special characters for safe HTML display
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
