<?php
/**
 * Twig Template Renderer
 * 
 * This script renders Twig templates to static HTML files
 * Run: php render.php
 */

require_once 'vendor/autoload.php';

// Initialize Twig
$loader = new \Twig\Loader\FilesystemLoader('templates');
$twig = new \Twig\Environment($loader, [
    'cache' => false,
    'autoescape' => 'html',
]);

// Define pages to render
$pages = [
    'landing' => 'index.html',
    'login' => 'auth/login.html',
    'signup' => 'auth/signup.html',
    'dashboard' => 'dashboard.html',
    'tickets' => 'tickets.html',
];

// Create output directories
$outputDir = 'public';
if (!is_dir($outputDir)) {
    mkdir($outputDir, 0755, true);
}

if (!is_dir($outputDir . '/auth')) {
    mkdir($outputDir . '/auth', 0755, true);
}

// Render each page
echo "🚀 Rendering Twig templates to HTML...\n\n";

foreach ($pages as $template => $outputFile) {
    try {
        $html = $twig->render("pages/{$template}.twig");
        $fullPath = $outputDir . '/' . $outputFile;
        
        file_put_contents($fullPath, $html);
        echo "✅ Rendered: {$outputFile}\n";
    } catch (Exception $e) {
        echo "❌ Error rendering {$template}: " . $e->getMessage() . "\n";
    }
}

echo "\n✨ Done! HTML files generated in the 'public' directory.\n";
echo "📂 You can now serve the 'public' directory with any web server.\n\n";
echo "Quick start options:\n";
echo "  1. PHP: php -S localhost:8000 -t public\n";
echo "  2. Python: python -m http.server 8000 --directory public\n";
echo "  3. Node: npx serve public\n\n";
?>