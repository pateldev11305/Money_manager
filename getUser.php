<?php
// getUser.php
require_once 'db.php';
header('Content-Type: application/json');

if (isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'logged_in', 'user' => $_SESSION['user_name']]);
} else {
    echo json_encode(['status' => 'logged_out']);
}
?>
