<?php
include 'db.php';
session_start();

$msg = "";

// if already logged in go to game
if(isset($_SESSION['username'])){
    header("Location: index.php");
    exit();
}

if(isset($_POST['login'])){
    $username = $_POST['username'];
    $password = md5($_POST['password']); // md5 same as register

    $sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = mysqli_query($conn, $sql);

    if(mysqli_num_rows($result) == 1){
        $row = mysqli_fetch_assoc($result);
        $_SESSION['username'] = $row['username'];
        $_SESSION['user_id'] = $row['id'];
        $_SESSION['score'] = $row['score'];
        header("Location: index.php");
        exit();
    } else {
        $msg = "Wrong username or password!";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Login - Snake Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="login-box">
    <h2>🐍 Snake Game Login</h2>
    <?php if($msg != "") echo "<p class='msg'>$msg</p>"; ?>
    <form method="POST">
        <input type="text" name="username" placeholder="Username" required><br><br>
        <input type="password" name="password" placeholder="Password" required><br><br>
        <button type="submit" name="login">Login</button>
    </form>
    <br>
    <p>No account? <a href="register.php">Register here</a></p>
</div>
</body>
</html>