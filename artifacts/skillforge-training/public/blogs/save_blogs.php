<?php
/**
 * AI Course Academy — Blog Save API
 * Writes blogs.json to the server so all users see published posts.
 *
 * SECURITY: Protected by a secret token. Only requests with the correct
 * Authorization header are allowed to write.
 *
 * Upload this file to: /blogs/save_blogs.php on your BigRock server.
 */

// ── CORS — only allow your own domain ─────────────────────────────
$allowed_origins = [
    'https://aicourses.cloud',
    'https://www.aicourses.cloud',
    'http://localhost:5173',   // local dev
    'http://localhost:4173',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=UTF-8');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Only allow POST ────────────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// ── Secret token check ─────────────────────────────────────────────
// IMPORTANT: Change this token to something secret and update
// VITE_BLOG_SAVE_TOKEN in your .env file to match.
$secret_token = 'AICOURSE_BLOG_SECRET_2025'; // change this!

$auth_header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
$provided_token = str_replace('Bearer ', '', $auth_header);

if (!hash_equals($secret_token, $provided_token)) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

// ── Read and validate JSON body ────────────────────────────────────
$raw = file_get_contents('php://input');
if (empty($raw)) {
    http_response_code(400);
    echo json_encode(['error' => 'Empty body']);
    exit;
}

$posts = json_decode($raw, true);
if (!is_array($posts)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON — expected an array']);
    exit;
}

// ── Validate each post has required fields ─────────────────────────
foreach ($posts as $post) {
    if (empty($post['id']) || empty($post['slug']) || empty($post['title'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Each post must have id, slug, and title']);
        exit;
    }
}

// ── Write blogs.json ───────────────────────────────────────────────
$file_path = __DIR__ . '/blogs.json';

// Only write published posts to the public file
$published = array_values(array_filter($posts, function($p) {
    return !isset($p['published']) || $p['published'] === true;
}));

$json = json_encode($published, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if ($json === false) {
    http_response_code(500);
    echo json_encode(['error' => 'JSON encoding failed']);
    exit;
}

// Write atomically using a temp file
$tmp = $file_path . '.tmp';
$written = file_put_contents($tmp, $json, LOCK_EX);

if ($written === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to write file. Check server file permissions.']);
    exit;
}

if (!rename($tmp, $file_path)) {
    unlink($tmp);
    http_response_code(500);
    echo json_encode(['error' => 'Failed to move file into place']);
    exit;
}

// ── Success ────────────────────────────────────────────────────────
echo json_encode([
    'success' => true,
    'count'   => count($published),
    'message' => count($published) . ' post(s) saved to blogs.json',
]);
