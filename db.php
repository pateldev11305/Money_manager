<?php
// db.php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// MySQL Database Credentials
$host = '127.0.0.1';
$db_name = 'money_manager';
$db_user = 'root'; 
// NOTE: If you are using MAMP on Mac, the password is usually 'root'. 
// If using XAMPP, it is usually empty ''.
$db_pass = 'Nitr0gen@'; 

try {
    // 1. Connect to MySQL server
    $db = new PDO("mysql:host=$host", $db_user, $db_pass);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 2. Create the database automatically if it doesn't exist
    $db->exec("CREATE DATABASE IF NOT EXISTS `$db_name`");
    
    // 3. Connect to the specific database
    $db->exec("USE `$db_name`");

    // 4. Create the users table 
    $query = "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $db->exec($query);
    
} catch(PDOException $e) {
    die("MySQL Connection failed: " . $e->getMessage() . "<br><br><b>Make sure your MySQL server is running in your control panel!</b>");
}
?>
