# Unique Visitor Counter Implementation Guide

This guide contains everything you need to implement the unique visitor tracking system on any other website. It includes the database schema, the backend PHP API, and the frontend JavaScript logic.

## 1. Database Setup (MySQL)

Run this SQL command in phpMyAdmin or your database manager to create the required `visitors` table:

```sql
CREATE TABLE `visitors` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `visit_time` timestamp NOT NULL DEFAULT current_timestamp(),
  `ip_address` varchar(45) NOT NULL,
  `device_id` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `device_id` (`device_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
```

*(Note: We have strictly removed the `user_agent` column here since it caused the previous bugs. It only tracks unique devices and IPs).*

---

## 2. API Backend (`visitor.php`)

Create a file named `visitor.php` on your server and paste this exact PHP code. Make sure you also have a valid `db.php` file in the same folder that connects to your database!

```php
<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

// Include your database connection script here
include "db.php";

// Get request method & action
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// ===============================
// 1. ADD UNIQUE VISITOR
// ===============================
if ($method === "POST" && $action === "visit") {
    // Get JSON data sent from the frontend
    $data = json_decode(file_get_contents("php://input"), true);
    
    $deviceId = $data['device_id'] ?? '';
    $ip = $_SERVER['REMOTE_ADDR'];

    // Validate device_id
    if (empty($deviceId)) {
        echo json_encode(["error" => "Device ID required"]);
        exit;
    }

    // Check if device already exists in the database
    $check = $conn->prepare("SELECT id FROM visitors WHERE device_id = ?");
    $check->bind_param("s", $deviceId);
    $check->execute();
    $result = $check->get_result();

    if ($result->num_rows == 0) {
        // Insert new unique visitor
        $stmt = $conn->prepare("INSERT INTO visitors (device_id, ip_address) VALUES (?, ?)");
        $stmt->bind_param("ss", $deviceId, $ip);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "New unique visitor added"]);
        } else {
            echo json_encode(["status" => "error", "error" => $stmt->error]);
        }
    } else {
        echo json_encode(["status" => "exists", "message" => "Visitor already counted"]);
    }
}
// ===============================
// 2. TOTAL UNIQUE VISITORS
// ===============================
elseif ($method === "GET" && $action === "total") {
    $result = $conn->query("SELECT COUNT(*) AS total FROM visitors");
    echo json_encode($result->fetch_assoc());
}
// ===============================
// 3. TODAY'S VISITORS
// ===============================
elseif ($method === "GET" && $action === "today") {
    $result = $conn->query("SELECT COUNT(*) AS today_visits FROM visitors WHERE DATE(visit_time) = CURDATE()");
    echo json_encode($result->fetch_assoc());
}
// ===============================
// INVALID REQUEST
// ===============================
else {
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
}
?>
```

---

## 3. Frontend Logic (JavaScript)

You need two pieces of logic on your frontend: one to **register** the user when they visit, and one to **fetch** the total count to display in your footer or dashboard.

### A. Registering the Visitor (Add to your `index.html` or main React file)
This script generates a unique tracking ID using `localStorage` so that the same user isn't counted twice.

```javascript
// Place this inside a <script> tag in your head/body, or inside a React useEffect Hook
let deviceId = localStorage.getItem("device_id");

// Generate a totally unique hash if the user is visiting for the very first time
if (!deviceId) {
    deviceId = "dev-" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("device_id", deviceId);
}

// Send the ping to the API to register the visit
fetch("https://your-domain.com/API/visitor.php?action=visit", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ device_id: deviceId })
}).catch(e => console.error("Visitor tracking failed", e));
```

### B. Displaying Total Visitors (React Example)
This is how you fetch the number to show exactly how many people have visited.

```jsx
import React, { useState, useEffect } from 'react';

export default function VisitorCounter() {
    const [totalVisitors, setTotalVisitors] = useState(0);

    useEffect(() => {
        // Ask the API for the total count on component load
        fetch("https://your-domain.com/API/visitor.php?action=total")
            .then(res => res.json())
            .then(data => setTotalVisitors(data.total))
            .catch(e => console.error("Visitor fetch failed", e));
    }, []);

    return (
        <div className="visitor-badge">
            👥 Total Visitors: <span style={{ color: 'red', fontWeight: 'bold' }}>{totalVisitors}</span>
        </div>
    );
}
```
