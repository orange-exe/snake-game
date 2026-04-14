<?php
// database connection file
// made by student - connect to mysql

$host = "localhost";
$user = "root";
$pass = ""; // default xampp password is empty
$db   = "snake_db";

$conn = mysqli_connect($host, $user, $pass, $db);

// check if connected
if(!$conn){
    die("Connection failed: " . mysqli_connect_error());
}

// echo "connected"; // used this for testing, can remove later
?>