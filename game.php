<?php
session_start();
if(!isset($_SESSION['user'])) { header("location: index.php"); }
?>
<html>
<head>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h3>Welcome, <span id="myname"><?php echo $_SESSION['user']; ?></span> | Score: <span id="myscore">0</span></h3>
    <canvas id="gameCanvas" width="800" height="500" style="border:2px solid black; background:#eee;"></canvas>
    <script src="script.js"></script>
    <br><a href="logout.php">Exit Game</a>
</body>
</html>