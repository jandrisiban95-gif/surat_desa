<?php
$host = 'localhost';
$username = 'root';
$password = '';
$database = 'surat_desa';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
    
    // Set timezone
    $pdo->exec("SET time_zone = '+07:00'");
    
} catch(PDOException $e) {
    // Log error instead of displaying it
    error_log("Database connection failed: " . $e->getMessage());
    
    // Show user-friendly error
    die("
    <!DOCTYPE html>
    <html>
    <head>
        <title>Database Error</title>
        <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f8f9fa; }
            .error-box { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 500px; margin: 0 auto; }
            .error-icon { font-size: 3rem; color: #e74c3c; margin-bottom: 20px; }
        </style>
    </head>
    <body>
        <div class='error-box'>
            <div class='error-icon'>⚠</div>
            <h2>Database Connection Error</h2>
            <p>Tidak dapat terhubung ke database. Pastikan:</p>
            <ul style='text-align: left;'>
                <li>XAMPP MySQL sudah berjalan</li>
                <li>Database 'surat_desa' sudah dibuat</li>
                <li>Konfigurasi database benar</li>
            </ul>
            <p><a href='#' onclick='location.reload()'>Coba Lagi</a></p>
        </div>
    </body>
    </html>
    ");
}

// Security function
function sanitizeInput($input) {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

// File upload validation
function validateFileUpload($file, $allowedTypes = ['pdf', 'jpg', 'jpeg', 'png'], $maxSize = 10485760) {
    $errors = [];
    
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors[] = 'Error uploading file.';
        return $errors;
    }
    
    $fileSize = $file['size'];
    $fileName = $file['name'];
    $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    
    if (!in_array($fileExt, $allowedTypes)) {
        $errors[] = 'File type not allowed. Allowed: ' . implode(', ', $allowedTypes);
    }
    
    if ($fileSize > $maxSize) {
        $errors[] = 'File size too large. Max: ' . ($maxSize / 1024 / 1024) . 'MB';
    }
    
    return $errors;
}

// Generate secure filename
function generateSecureFilename($originalName) {
    $extension = pathinfo($originalName, PATHINFO_EXTENSION);
    $basename = pathinfo($originalName, PATHINFO_FILENAME);
    $basename = preg_replace('/[^a-zA-Z0-9]/', '_', $basename);
    $basename = substr($basename, 0, 50); // Limit length
    return $basename . '_' . time() . '_' . uniqid() . '.' . $extension;
}
?>