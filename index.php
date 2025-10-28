<?php
/**
 * TicketApp - Twig Version
 * Simple PHP router for development
 */

// Check if Twig is installed
if (!file_exists('vendor/autoload.php')) {
    die('
        <h1>Twig Not Installed</h1>
        <p>Please run: <code>composer install</code></p>
        <p>Or render templates to HTML: <code>php render.php</code></p>
    ');
}

require_once 'vendor/autoload.php';

// Initialize Twig
$loader = new \Twig\Loader\FilesystemLoader('templates');
$twig = new \Twig\Environment($loader, [
    'cache' => false,
    'autoescape' => 'html',
    'debug' => true,
]);

// Simple routing
$uri = $_SERVER['REQUEST_URI'];
$path = parse_url($uri, PHP_URL_PATH);

// Route mapping
$routes = [
    '/' => 'pages/landing.twig',
    '/index.php' => 'pages/landing.twig',
    '/auth/login.html' => 'pages/login.twig',
    '/auth/signup.html' => 'pages/signup.twig',
    '/dashboard.html' => 'pages/dashboard.twig',
    '/tickets.html' => 'pages/tickets.twig',
];

// Find matching route
$template = $routes[$path] ?? null;

// Serve static assets
if (preg_match('/\.(css|js|svg|png|jpg|jpeg|gif|ico)$/', $path)) {
    return false; // Let PHP's built-in server handle static files
}

// Render template or show 404
if ($template) {
    try {
        echo $twig->render($template);
    } catch (Exception $e) {
        http_response_code(500);
        echo '<h1>Template Error</h1>';
        echo '<p>' . htmlspecialchars($e->getMessage()) . '</p>';
    }
} else {
    http_response_code(404);
    echo '<h1>404 - Page Not Found</h1>';
    echo '<p>The page you requested could not be found.</p>';
    echo '<p><a href="/">Go to Home Page</a></p>';
}