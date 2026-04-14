<?php
// updates score and position of current player
include 'db.php';
session_start();

header('Content-Type: application/json');

if(!isset($_SESSION['username'])){
    echo json_encode(["status" => "not logged in"]);
    exit();
}

$username = $_SESSION['username'];
$user_id = $_SESSION['user_id'];

// get data from javascript (sent as POST)
$x = isset($_POST['x']) ? intval($_POST['x']) : 0;
$y = isset($_POST['y']) ? intval($_POST['y']) : 0;
$score = isset($_POST['score']) ? intval($_POST['score']) : 0;
$size1 = isset($_POST['size']) ? intval($_POST['size']) : 15; // size1 because size is reserved? idk

// update or insert game_state for this player
// first check if row exists
$check = mysqli_query($conn, "SELECT * FROM game_state WHERE username='$username'");

if(mysqli_num_rows($check) > 0){
    // update
    $sql = "UPDATE game_state SET x=$x, y=$y, score=$score, size=$size1, updated_at=NOW() WHERE username='$username'";
    mysqli_query($conn, $sql);
} else {
    // insert new row
    $sql = "INSERT INTO game_state (username, x, y, score, size, updated_at) VALUES ('$username', $x, $y, $score, $size1, NOW())";
    mysqli_query($conn, $sql);
}

// also update high score in users table if score is better
$getScore = mysqli_query($conn, "SELECT score FROM users WHERE id=$user_id");
$scoreRow = mysqli_fetch_assoc($getScore);
$oldScore = $scoreRow['score'];

if($score > $oldScore){
    mysqli_query($conn, "UPDATE users SET score=$score WHERE id=$user_id");
    $_SESSION['score'] = $score;
}

echo json_encode(["status" => "ok", "score" => $score]);
?>