// Main application initialization and global utilities

document.addEventListener('DOMContentLoaded', function() {
    // Initialize app
    initApp();
});

/**
 * Initialize the application
 */
function initApp() {
    // Update navigation based on auth status
    updateNavigationState();
    
    // Add smooth scroll behavior
    setupSmoothScroll();
    
    // Setup mobile menu toggle
    setupMobileMenu();
    
    // Close modals on escape key
    setupModalKeyboardHandlers();
}

/**
 * Update navigation based on authentication state
 */
function updateNavigationState() {
    const isAuth = isAuthenticated();
    const dashboardLink = document.getElementById('dashboardLink');
    const authLinks = document.getElementById('authLinks');
    const logoutLink = document.getElementById('logoutLink');
    
    if (dashboardLink) {
        dashboardLink.style.display = isAuth ? 'block' : 'none';
    }
    
    if (authLinks) {
        authLinks.style.display = isAuth ? 'none' : 'block';
    }
    
    if (logoutLink) {
        logoutLink.style.display = isAuth ? 'block' : 'none';
    }
}

/**
 * Setup smooth scrolling for anchor links
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Setup mobile menu toggle
 */
function setupMobileMenu() {
    const toggle = document.getElementById('navbarToggle');
    const menu = document.getElementById('navbarMenu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            const isActive = menu.classList.toggle('active');
            toggle.classList.toggle('active');
            
            // Update aria-expanded
            toggle.setAttribute('aria-expanded', isActive);
            
            // Close menu when clicking outside
            if (isActive) {
                setTimeout(() => {
                    document.addEventListener('click', closeMenuOnClickOutside);
                }, 0);
            } else {
                document.removeEventListener('click', closeMenuOnClickOutside);
            }
        });
        
        // Close menu when clicking menu items
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

/**
 * Close mobile menu when clicking outside
 * @param {Event} event - Click event
 */
function closeMenuOnClickOutside(event) {
    const menu = document.getElementById('navbarMenu');
    const toggle = document.getElementById('navbarToggle');
    
    if (menu && toggle) {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) {
            menu.classList.remove('active');
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.removeEventListener('click', closeMenuOnClickOutside);
        }
    }
}

/**
 * Setup modal keyboard handlers
 */
function setupModalKeyboardHandlers() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
    });
}

/**
 * Format date for display
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    
    return date.toLocaleDateString();
}

/**
 * Format date to a specific format
 * @param {string} dateString - ISO date string
 * @param {string} format - Format type (short, long, full)
 * @returns {string} - Formatted date
 */
function formatDateTime(dateString, format = 'short') {
    const date = new Date(dateString);
    
    const options = {
        short: { month: 'short', day: 'numeric', year: 'numeric' },
        long: { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' },
        full: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    };
    
    return date.toLocaleDateString('en-US', options[format] || options.short);
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - Success status
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard', 'success', 2000);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        showToast('Failed to copy to clipboard', 'error');
        return false;
    }
}

/**
 * Get URL parameters
 * @returns {Object} - URL parameters as key-value pairs
 */
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    for (const [key, value] of params) {
        result[key] = value;
    }
    return result;
}

/**
 * Set URL parameter without page reload
 * @param {string} key - Parameter key
 * @param {string} value - Parameter value
 */
function setUrlParam(key, value) {
    const url = new URL(window.location);
    url.searchParams.set(key, value);
    window.history.pushState({}, '', url);
}

/**
 * Remove URL parameter without page reload
 * @param {string} key - Parameter key
 */
function removeUrlParam(key) {
    const url = new URL(window.location);
    url.searchParams.delete(key);
    window.history.pushState({}, '', url);
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} - True if in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Scroll to element
 * @param {string|HTMLElement} target - Element or selector
 * @param {number} offset - Offset from top (default: 0)
 */
function scrollToElement(target, offset = 0) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

/**
 * Generate random ID
 * @param {number} length - Length of ID (default: 8)
 * @returns {string} - Random ID
 */
function generateRandomId(length = 8) {
    return Math.random().toString(36).substring(2, length + 2);
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} - Cloned object
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} - True if empty
 */
function isEmptyObject(obj) {
    return Object.keys(obj).length === 0;
}

// Export utilities for global use
window.app = {
    formatDate,
    formatDateTime,
    debounce,
    throttle,
    copyToClipboard,
    getUrlParams,
    setUrlParam,
    removeUrlParam,
    isInViewport,
    scrollToElement,
    generateRandomId,
    deepClone,
    isEmptyObject
};