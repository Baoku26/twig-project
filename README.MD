# TicketApp - Twig Version

A fully functional Ticket Management System built with **Twig templates** and **custom CSS**, featuring authentication, CRUD operations, and a clean, modern UI.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Authentication](#authentication)
- [Ticket Management](#ticket-management)
- [Design System](#design-system)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Known Issues](#known-issues)

## ✨ Features

### Core Functionality

- ✅ **Public Landing Page** with hero section, features showcase, and CTA
- ✅ **Authentication System** (Login & Signup) with session management
- ✅ **Protected Routes** with automatic redirection
- ✅ **Dashboard** with ticket statistics and recent activity
- ✅ **Full CRUD Operations** for ticket management
- ✅ **Form Validation** with real-time feedback
- ✅ **Toast Notifications** for user feedback
- ✅ **Responsive Design** for mobile, tablet, and desktop
- ✅ **LocalStorage Persistence** for tickets and sessions

### UI/UX Features

- Modern, clean design with custom CSS
- Wavy SVG backgrounds and decorative elements
- Smooth animations and transitions
- Color-coded status badges
- Search and filter functionality
- Modal dialogs for create/edit/delete operations
- Character counter for text inputs
- Empty states with helpful messages

## 🛠 Tech Stack

| Technology                   | Purpose                                        |
| ---------------------------- | ---------------------------------------------- |
| **Twig**                     | Template engine for HTML generation            |
| **Custom CSS**               | Styling with CSS variables and modern features |
| **Vanilla JavaScript (ES6)** | Client-side interactivity                      |
| **LocalStorage API**         | Data persistence                               |
| **Inter Font**               | Typography                                     |

### No External Dependencies

This project uses **zero external libraries** for CSS or JavaScript, making it:

- Lightweight and fast
- Easy to understand and modify
- No build process required
- Works in any modern browser

## 📁 Project Structure

```
ticketapp-twig/
├── public/
│   └── assets/
│       ├── css/
│       │   ├── main.css          # Global styles, variables, layout
│       │   ├── components.css     # Reusable UI components
│       │   └── responsive.css     # Page-specific & responsive styles
│       └── js/
│           ├── auth.js            # Authentication utilities
│           ├── storage.js         # LocalStorage utilities
│           ├── validation.js      # Form validation
│           ├── toast.js           # Toast notifications
│           ├── tickets.js         # Tickets page logic
│           └── app.js             # Main app & global utilities
├── templates/
│   ├── base.twig                  # Base layout template
│   ├── partials/
│   │   ├── header.twig            # Navigation header
│   │   └── footer.twig            # Footer component
│   └── pages/
│       ├── landing.twig           # Landing page
│       ├── login.twig             # Login page
│       ├── signup.twig            # Signup page
│       ├── dashboard.twig         # Dashboard page
│       └── tickets.twig           # Ticket management page
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites

- A local web server (Apache, Nginx, or PHP built-in server)
- PHP with Twig installed (if rendering Twig templates)
- Modern web browser

### Option 1: Using PHP Built-in Server with Twig

1. **Install Twig via Composer:**

```bash
composer require "twig/twig:^3.0"
```

2. **Create a PHP router file (index.php):**

```php
<?php
require_once 'vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader('templates');
$twig = new \Twig\Environment($loader);

$route = $_GET['page'] ?? 'landing';

echo $twig->render("pages/{$route}.twig");
```

3. **Start the server:**

```bash
php -S localhost:8000
```

4. **Open in browser:**

```
http://localhost:8000
```

### Option 2: Pre-render to Static HTML

You can render Twig templates to static HTML files:

```php
<?php
require_once 'vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader('templates');
$twig = new \Twig\Environment($loader);

$pages = ['landing', 'login', 'signup', 'dashboard', 'tickets'];

foreach ($pages as $page) {
    $html = $twig->render("pages/{$page}.twig");
    $filename = $page === 'landing' ? 'index.html' : "{$page}.html";
    file_put_contents("public/{$filename}", $html);
}
```

Then serve the `public` directory with any web server.

### Option 3: Using Live Server (VS Code)

1. Install the "Live Server" extension in VS Code
2. Pre-render templates to HTML (see Option 2)
3. Right-click on `index.html` and select "Open with Live Server"

## 🔐 Authentication

### Session Management

The app uses localStorage to simulate authentication:

```javascript
// Session key
const AUTH_KEY = 'ticketapp_session';

// Session structure
{
  user: {
    id: string,
    name: string,
    email: string
  },
  token: string,
  timestamp: string (ISO date)
}
```

### Test Credentials

Use these credentials to log in:

| Email              | Password |
| ------------------ | -------- |
| `user@example.com` | `123456` |

### Protected Routes

The following pages require authentication:

- `/dashboard.html`
- `/tickets.html`

Unauthenticated users are automatically redirected to `/auth/login.html`.

### Auth Flow

1. **Login:**

   - User enters credentials
   - Validation performed client-side
   - Session created in localStorage
   - Redirect to dashboard

2. **Signup:**

   - User enters name, email, password
   - Form validation with password confirmation
   - Session created automatically
   - Redirect to dashboard

3. **Logout:**
   - Session cleared from localStorage
   - Redirect to landing page

## 🎫 Ticket Management

### Data Structure

Tickets are stored in localStorage with the following structure:

```javascript
{
  id: string,              // Unique identifier
  title: string,           // Ticket title (required, 3-100 chars)
  description: string,     // Optional description (max 300 chars)
  status: string,          // 'open', 'in_progress', or 'closed'
  createdAt: string,       // ISO date string
  updatedAt: string        // ISO date string
}
```

### CRUD Operations

#### Create

1. Click "New Ticket" button
2. Fill in title and status (required)
3. Optionally add description
4. Submit form

#### Read

- View all tickets in grid layout
- Search tickets by title or description
- Filter tickets by status

#### Update

1. Click "Edit" button on any ticket
2. Modify fields as needed
3. Submit form

#### Delete

1. Click "Delete" button on any ticket
2. Confirm deletion in modal dialog
3. Ticket permanently removed

### Validation Rules

| Field           | Rules                                                 |
| --------------- | ----------------------------------------------------- |
| **Title**       | Required, min 3 chars, max 100 chars                  |
| **Status**      | Required, must be: 'open', 'in_progress', or 'closed' |
| **Description** | Optional, max 300 chars                               |

### Status Colors

| Status      | Color | Hex Code  |
| ----------- | ----- | --------- |
| Open        | Green | `#22c55e` |
| In Progress | Amber | `#f59e0b` |
| Closed      | Gray  | `#9ca3af` |

## 🎨 Design System

### Color Palette

```css
--color-primary: #2563eb; /* Primary blue */
--color-primary-dark: #1e40af; /* Darker blue for hover */
--color-background: #f9fafb; /* Off-white background */
--color-text: #111827; /* Dark gray text */
--color-text-light: #6b7280; /* Light gray text */
--color-border: #e5e7eb; /* Border gray */
--color-success: #22c55e; /* Success green */
--color-warning: #f59e0b; /* Warning amber */
--color-danger: #ef4444; /* Danger red */
```

### Typography

- **Font Family:** Inter (Google Fonts)
- **Base Size:** 16px
- **Weights:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Line Heights:** 1.25 (tight), 1.5 (normal), 1.75 (relaxed)

### Spacing Scale

Based on 4px increments:

- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- 2XL: 48px
- 3XL: 64px

### Component Patterns

#### Buttons

```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-danger">Danger Button</button>
```

#### Cards

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
  </div>
  <div class="card-body">
    <p>Card content goes here</p>
  </div>
</div>
```

#### Forms

```html
<div class="form-group">
  <label for="input" class="form-label">Label</label>
  <input type="text" id="input" class="form-input" />
  <span class="form-error">Error message</span>
</div>
```

### Responsive Breakpoints

| Breakpoint | Width          | Description                   |
| ---------- | -------------- | ----------------------------- |
| Mobile     | < 768px        | Single column, stacked layout |
| Tablet     | 768px - 1024px | Two column layout             |
| Desktop    | > 1024px       | Full multi-column layout      |

## ♿ Accessibility

### Features Implemented

✅ **Semantic HTML:** Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`

✅ **ARIA Labels:** All interactive elements have appropriate labels

```html
<button aria-label="Close modal">×</button>
```

✅ **Keyboard Navigation:**

- Tab through all interactive elements
- Escape key closes modals
- Enter key submits forms

✅ **Focus States:** Visible focus indicators on all interactive elements

✅ **Color Contrast:** All text meets WCAG 2.1 AA standards

- Normal text: 4.5:1 ratio
- Large text: 3:1 ratio

✅ **Alt Text:** All images and icons have descriptive alt attributes

✅ **Form Validation:**

- Clear error messages
- `aria-required` on required fields
- `aria-invalid` on fields with errors

### Testing Checklist

- [ ] Test with screen reader (NVDA, JAWS, or VoiceOver)
- [ ] Navigate entire app using only keyboard
- [ ] Test color contrast with browser dev tools
- [ ] Verify focus indicators are visible
- [ ] Check form validation feedback

## 🌐 Browser Support

| Browser | Version  | Status             |
| ------- | -------- | ------------------ |
| Chrome  | Latest 2 | ✅ Fully Supported |
| Firefox | Latest 2 | ✅ Fully Supported |
| Safari  | Latest 2 | ✅ Fully Supported |
| Edge    | Latest 2 | ✅ Fully Supported |
| Opera   | Latest 2 | ✅ Fully Supported |

### Required Browser Features

- CSS Grid & Flexbox
- CSS Custom Properties (Variables)
- ES6+ JavaScript
- LocalStorage API
- Fetch API (if implementing real API calls)

## 🐛 Known Issues

### Current Limitations

1. **Authentication is Simulated**

   - Uses localStorage instead of real backend
   - No password encryption
   - Session persists indefinitely

2. **No Backend Integration**

   - All data stored in browser localStorage
   - Data lost on browser cache clear
   - No server-side validation

3. **Limited Search**

   - Basic substring matching only
   - No fuzzy search or advanced filters

4. **No Pagination**
   - All tickets loaded at once
   - May have performance issues with 100+ tickets

### Future Enhancements

- [ ] Implement real backend API
- [ ] Add user profile management
- [ ] Export tickets to CSV/PDF
- [ ] Add ticket comments/history
- [ ] Implement team collaboration features
- [ ] Add email notifications
- [ ] Dark mode support
- [ ] Internationalization (i18n)

## 🤝 Contributing

To modify or extend this project:

1. **CSS Changes:** Edit files in `public/assets/css/`
2. **JavaScript Logic:** Edit files in `public/assets/js/`
3. **Templates:** Edit Twig files in `templates/`
4. **Colors/Variables:** Modify `:root` variables in `main.css`

## 📄 License

This project is open source and available for educational purposes.

## 👥 Credits

- **Design:** Custom minimal design
- **Icons:** Custom SVG icons
- **Font:** Inter by Rasmus Andersson
- **Color Palette:** Tailwind-inspired colors

---

## 📞 Support

For issues or questions:

1. Check this README thoroughly
2. Review code comments in source files
3. Test with browser developer tools
4. Clear localStorage and try again

---

**Built with ❤️ using Twig, Custom CSS, and Vanilla JavaScript**
