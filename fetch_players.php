<?php
// this file returns other players from database
// used for fake multiplayer (polling)
include 'db.php';
session_start();

header('Content-Type: application/json');

$myname = $_SESSION['username'];

// get all game_state entries except current player
$sql = "SELECT * FROM game_state WHERE username != '$myname'";
$result = mysqli_query($conn, $sql);

$players = array();

while($row = mysqli_fetch_assoc($result)){
    // only show players who updated in last 10 seconds
    $lasttime = strtotime($row['updated_at']);
    $now = time();
    $diff = $now - $lasttime;

    if($diff < 10){ // active in last 10 seconds
        $players[] = array(
            "username" => $row['username'],
            "x" => $row['x'],
            "y" => $row['y'],
            "score" => $row['score'],
            "size" => $row['size']
        );
    }
}

echo json_encode($players);
?>