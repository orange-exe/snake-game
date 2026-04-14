<?php
session_start();
if(!isset($_SESSION['username'])){
    header("Location: login.php");
    exit();
}
$username = $_SESSION['username'];
$highscore = $_SESSION['score'];
?>
<!DOCTYPE html>
<html>
<head>
    <title>Snake Game - Multiplayer</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div id="topbar">
    <span>👤 <?php echo $username; ?></span>
    <span>⭐ High Score: <b id="highScoreDisplay"><?php echo $highscore; ?></b></span>
    <span>Score: <b id="scoreDisplay">0</b></span>
    <a href="logout.php" id="logoutBtn">Logout</a>
</div>

<div id="gameArea">
    <canvas id="gameCanvas" width="800" height="600"></canvas>
    <div id="overlay">
        <h2>🐍 Snake Game</h2>
        <p>Use Arrow Keys or Mouse to move</p>
        <p>Eat the red food to grow!</p>
        <button id="startBtn" onclick="startGame()">Start Game</button>
    </div>
    <div id="gameOverScreen" style="display:none;">
        <h2>Game Over!</h2>
        <p>Your Score: <span id="finalScore">0</span></p>
        <button onclick="startGame()">Play Again</button>
    </div>
</div>

<div id="leaderboard">
    <h3>Players Online</h3>
    <ul id="playerList">
        <li>Loading...</li>
    </ul>
</div>

<script src="script.js"></script>
<script>
    // pass php variables to js
    var currentPlayer = "<?php echo $username; ?>";
</script>

</body>
</html>
