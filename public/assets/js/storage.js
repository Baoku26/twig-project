// LocalStorage utilities for ticket management

const TICKETS_KEY = "ticketapp_tickets";

/**
 * Initialize storage with demo data if empty
 */
function initializeStorage() {
  const tickets = getTickets();
  if (tickets.length === 0) {
    // Add some demo tickets
    const demoTickets = [
      {
        id: generateId(),
        title: "Welcome to TicketApp",
        description:
          "This is your first ticket. Feel free to edit or delete it!",
        status: "open",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: "Setup project environment",
        description:
          "Configure development environment and install dependencies",
        status: "in_progress",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: generateId(),
        title: "Review documentation",
        description:
          "Go through the README and understand the application structure",
        status: "closed",
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
      },
    ];
    saveTickets(demoTickets);
  }
}

/**
 * Generate unique ID
 * @returns {string}
 */
function generateId() {
  return "ticket_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}

/**
 * Get all tickets from storage
 * @returns {Array}
 */
function getTickets() {
  try {
    const tickets = localStorage.getItem(TICKETS_KEY);
    return tickets ? JSON.parse(tickets) : [];
  } catch (e) {
    console.error("Error parsing tickets:", e);
    return [];
  }
}

/**
 * Save tickets to storage
 * @param {Array} tickets - Array of ticket objects
 */
function saveTickets(tickets) {
  try {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
  } catch (e) {
    console.error("Error saving tickets:", e);
  }
}

/**
 * Get a single ticket by ID
 * @param {string} id - Ticket ID
 * @returns {object|null}
 */
function getTicketById(id) {
  const tickets = getTickets();
  return tickets.find((ticket) => ticket.id === id) || null;
}

/**
 * Create a new ticket
 * @param {object} ticketData - Ticket data
 * @returns {object} - Created ticket
 */
function createTicket(ticketData) {
  const tickets = getTickets();

  const newTicket = {
    id: generateId(),
    title: ticketData.title,
    description: ticketData.description || "",
    status: ticketData.status || "open",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tickets.unshift(newTicket);
  saveTickets(tickets);

  return newTicket;
}

/**
 * Update an existing ticket
 * @param {string} id - Ticket ID
 * @param {object} updates - Updated ticket data
 * @returns {object|null} - Updated ticket or null if not found
 */
function updateTicket(id, updates) {
  const tickets = getTickets();
  const index = tickets.findIndex((ticket) => ticket.id === id);

  if (index === -1) {
    return null;
  }

  tickets[index] = {
    ...tickets[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  saveTickets(tickets);
  return tickets[index];
}

/**
 * Delete a ticket
 * @param {string} id - Ticket ID
 * @returns {boolean} - True if deleted, false if not found
 */
function deleteTicket(id) {
  const tickets = getTickets();
  const filteredTickets = tickets.filter((ticket) => ticket.id !== id);

  if (filteredTickets.length === tickets.length) {
    return false; // Ticket not found
  }

  saveTickets(filteredTickets);
  return true;
}

/**
 * Get ticket statistics
 * @returns {object} - Statistics object
 */
function getTicketStats() {
  const tickets = getTickets();

  return {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    inProgress: tickets.filter((t) => t.status === "in_progress").length,
    closed: tickets.filter((t) => t.status === "closed").length,
  };
}

/**
 * Filter tickets by status
 * @param {string} status - Status to filter by
 * @returns {Array} - Filtered tickets
 */
function filterTicketsByStatus(status) {
  const tickets = getTickets();

  if (status === "all" || !status) {
    return tickets;
  }

  return tickets.filter((ticket) => ticket.status === status);
}

/**
 * Search tickets by query
 * @param {string} query - Search query
 * @returns {Array} - Matching tickets
 */
function searchTickets(query) {
  const tickets = getTickets();

  if (!query || query.trim() === "") {
    return tickets;
  }

  const lowerQuery = query.toLowerCase();

  return tickets.filter((ticket) => {
    return (
      ticket.title.toLowerCase().includes(lowerQuery) ||
      (ticket.description &&
        ticket.description.toLowerCase().includes(lowerQuery))
    );
  });
}

/**
 * Clear all tickets (for testing purposes)
 */
function clearAllTickets() {
  localStorage.removeItem(TICKETS_KEY);
}
