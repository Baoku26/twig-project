// Tickets page functionality

let currentEditingTicketId = null;
let currentDeleteTicketId = null;
let allTickets = [];

document.addEventListener("DOMContentLoaded", function () {
  // Check authentication
  if (!isAuthenticated()) {
    showToast("Please login to access tickets", "error");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
    return;
  }

  // Initialize storage with demo data
  initializeStorage();

  // Load and display tickets
  loadTickets();

  // Setup form handlers
  setupTicketForm();
  setupCharCounter();
});

/**
 * Load and display all tickets
 */
function loadTickets() {
  allTickets = getTickets();
  renderTickets(allTickets);
}

/**
 * Render tickets to the grid
 * @param {Array} tickets - Tickets to render
 */
function renderTickets(tickets) {
  const grid = document.getElementById("ticketsGrid");

  if (!tickets || tickets.length === 0) {
    grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#f9fafb"/>
                    <path d="M32 20v24M20 32h24" stroke="#9ca3af" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <h3>No Tickets Found</h3>
                <p>Create your first ticket to get started</p>
                <button onclick="openCreateModal()" class="btn btn-primary">Create Ticket</button>
            </div>
        `;
    return;
  }

  grid.innerHTML = tickets.map((ticket) => createTicketCard(ticket)).join("");
}

/**
 * Create HTML for a ticket card
 * @param {object} ticket - Ticket data
 * @returns {string} - HTML string
 */
function createTicketCard(ticket) {
  const statusLabel = formatStatus(ticket.status);
  const description = ticket.description || "No description provided";
  const truncatedDescription =
    description.length > 150
      ? description.substring(0, 150) + "..."
      : description;

  return `
    <div class="ticket-card">
      <div class="ticket-card-header">
        <h3 class="ticket-card-title">${escapeHtml(ticket.title)}</h3>
        <span class="status-badge status-${ticket.status}">
          ${statusLabel}
        </span>
      </div>
      <div class="ticket-card-body">
        <p class="ticket-card-description">
          ${escapeHtml(truncatedDescription)}
        </p>
      </div>
      <div class="ticket-card-actions">
        <button
          onclick="openEditModal('${ticket.id}')"
          class="btn btn-sm btn-secondary"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.333 2A2.827 2.827 0 0 1 14 4.667L5.333 13.333H2v-3.333L10.667 2z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Edit
        </button>
        <button
          onclick="openDeleteModal('${ticket.id}')"
          class="btn btn-sm btn-danger"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Delete
        </button>
      </div>
    </div>
  `;
}

/**
 * Format status for display
 * @param {string} status - Status value
 * @returns {string} - Formatted status
 */
function formatStatus(status) {
  const statusMap = {
    open: "Open",
    in_progress: "In Progress",
    closed: "Closed",
  };
  return statusMap[status] || status;
}

/**
 * Open create ticket modal
 */
function openCreateModal() {
  currentEditingTicketId = null;
  document.getElementById("modalTitle").textContent = "Create New Ticket";
  document.getElementById("submitBtn").textContent = "Create Ticket";

  // Reset form
  document.getElementById("ticketForm").reset();
  document.getElementById("ticketId").value = "";
  clearFormErrors();

  // Reset character count
  document.getElementById("charCount").textContent = "0";
  document.getElementById("charCount").style.color = "var(--color-text-light)";

  // Show modal
  document.getElementById("ticketModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

/**
 * Open edit ticket modal
 * @param {string} ticketId - ID of ticket to edit
 */
function openEditModal(ticketId) {
  const ticket = getTicketById(ticketId);
  if (!ticket) {
    showToast("Ticket not found", "error");
    return;
  }

  currentEditingTicketId = ticketId;
  document.getElementById("modalTitle").textContent = "Edit Ticket";
  document.getElementById("submitBtn").textContent = "Update Ticket";

  // Populate form
  document.getElementById("ticketId").value = ticket.id;
  document.getElementById("ticketTitle").value = ticket.title;
  document.getElementById("ticketStatus").value = ticket.status;
  document.getElementById("ticketDescription").value = ticket.description || "";

  // Update char count
  updateCharCount();

  clearFormErrors();

  // Show modal
  document.getElementById("ticketModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

/**
 * Close ticket modal
 */
function closeTicketModal() {
  document.getElementById("ticketModal").classList.remove("active");
  document.body.style.overflow = "auto";
  currentEditingTicketId = null;
}

/**
 * Open delete confirmation modal
 * @param {string} ticketId - ID of ticket to delete
 */
function openDeleteModal(ticketId) {
  currentDeleteTicketId = ticketId;
  document.getElementById("deleteModal").classList.add("active");
  document.body.style.overflow = "hidden";

  // Setup delete confirmation
  document.getElementById("confirmDeleteBtn").onclick = confirmDelete;
}

/**
 * Close delete modal
 */
function closeDeleteModal() {
  document.getElementById("deleteModal").classList.remove("active");
  document.body.style.overflow = "auto";
  currentDeleteTicketId = null;
}

/**
 * Confirm and execute ticket deletion
 */
function confirmDelete() {
  if (!currentDeleteTicketId) return;

  const success = deleteTicket(currentDeleteTicketId);

  if (success) {
    showToast("Ticket deleted successfully", "success");
    loadTickets();
    closeDeleteModal();
  } else {
    showToast("Failed to delete ticket", "error");
  }
}

/**
 * Setup ticket form submission
 */
function setupTicketForm() {
  const form = document.getElementById("ticketForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors
    clearFormErrors();

    // Get form data
    const formData = {
      title: document.getElementById("ticketTitle").value.trim(),
      status: document.getElementById("ticketStatus").value,
      description: document.getElementById("ticketDescription").value.trim(),
    };

    // Validate form
    const validation = validateTicketForm(formData);

    if (!validation.isValid) {
      // Show errors
      Object.keys(validation.errors).forEach((field) => {
        const fieldId =
          field === "title"
            ? "ticketTitle"
            : field === "status"
            ? "ticketStatus"
            : "ticketDescription";
        showFieldError(fieldId, validation.errors[field]);
      });
      return;
    }

    // Create or update ticket
    if (currentEditingTicketId) {
      // Update existing ticket
      const updated = updateTicket(currentEditingTicketId, formData);
      if (updated) {
        showToast("Ticket updated successfully", "success");
        loadTickets();
        closeTicketModal();
      } else {
        showToast("Failed to update ticket", "error");
      }
    } else {
      // Create new ticket
      const created = createTicket(formData);
      if (created) {
        showToast("Ticket created successfully", "success");
        loadTickets();
        closeTicketModal();
      } else {
        showToast("Failed to create ticket", "error");
      }
    }
  });
}

/**
 * Setup character counter for description
 */
function setupCharCounter() {
  const textarea = document.getElementById("ticketDescription");
  const charCount = document.getElementById("charCount");

  if (textarea && charCount) {
    textarea.addEventListener("input", updateCharCount);
  }
}

/**
 * Update character count display
 */
function updateCharCount() {
  const textarea = document.getElementById("ticketDescription");
  const charCount = document.getElementById("charCount");

  if (!textarea || !charCount) return;

  const length = textarea.value.length;
  charCount.textContent = length;

  if (length > 300) {
    charCount.style.color = "var(--color-danger)";
  } else if (length > 250) {
    charCount.style.color = "var(--color-warning)";
  } else {
    charCount.style.color = "var(--color-text-light)";
  }
}

/**
 * Filter tickets by status
 */
function filterTickets() {
  const status = document.getElementById("statusFilter").value;
  const searchQuery = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  let filtered = allTickets;

  // Filter by status
  if (status !== "all") {
    filtered = filtered.filter((ticket) => ticket.status === status);
  }

  // Filter by search query
  if (searchQuery) {
    filtered = filtered.filter((ticket) => {
      return (
        ticket.title.toLowerCase().includes(searchQuery) ||
        (ticket.description &&
          ticket.description.toLowerCase().includes(searchQuery))
      );
    });
  }

  renderTickets(filtered);
}

/**
 * Search tickets by query
 */
function searchTickets() {
  const searchQuery = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();
  const status = document.getElementById("statusFilter").value;

  let filtered = allTickets;

  // Filter by search query
  if (searchQuery) {
    filtered = filtered.filter((ticket) => {
      return (
        ticket.title.toLowerCase().includes(searchQuery) ||
        (ticket.description &&
          ticket.description.toLowerCase().includes(searchQuery))
      );
    });
  }

  // Filter by status
  if (status !== "all") {
    filtered = filtered.filter((ticket) => ticket.status === status);
  }

  renderTickets(filtered);
}

/**
 * Show field error
 * @param {string} fieldId - Field ID
 * @param {string} message - Error message
 */
function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorSpan = document.getElementById(fieldId + "-error");

  if (input) input.classList.add("error");
  if (errorSpan) errorSpan.textContent = message;
}

/**
 * Clear field error
 * @param {string} fieldId - Field ID
 */
function clearFieldError(fieldId) {
  const input = document.getElementById(fieldId);
  const errorSpan = document.getElementById(fieldId + "-error");

  if (input) input.classList.remove("error");
  if (errorSpan) errorSpan.textContent = "";
}

/**
 * Clear all form errors
 */
function clearFormErrors() {
  const errorSpans = document.querySelectorAll(".form-error");
  const inputs = document.querySelectorAll(
    ".form-input, .form-select, .form-textarea"
  );

  errorSpans.forEach((span) => (span.textContent = ""));
  inputs.forEach((input) => input.classList.remove("error"));
}

// Make functions available globally
window.openCreateModal = openCreateModal;
window.openEditModal = openEditModal;
window.closeTicketModal = closeTicketModal;
window.openDeleteModal = openDeleteModal;
window.closeDeleteModal = closeDeleteModal;
window.filterTickets = filterTickets;
window.searchTickets = searchTickets;
