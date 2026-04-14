<?php
include 'db.php';
session_start();

$msg = "";

if(isset($_POST['register'])){
    $username = $_POST['username'];
    $password = $_POST['password'];
    $password2 = $_POST['password2'];

    // check if passwords match
    if($password != $password2){
        $msg = "Passwords do not match!";
    } else {
        // check if username already exists
        $check = mysqli_query($conn, "SELECT * FROM users WHERE username='$username'");
        if(mysqli_num_rows($check) > 0){
            $msg = "Username already taken!";
        } else {
            // save to database
            $hashed = md5($password); // using md5 for now, teacher said its okay for project
            $sql = "INSERT INTO users (username, password, score) VALUES ('$username', '$hashed', 0)";
            $result = mysqli_query($conn, $sql);
            if($result){
                $msg = "Registration successful! <a href='login.php'>Login here</a>";
            } else {
                $msg = "Something went wrong, try again.";
            }
        }
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Register - Snake Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="login-box">
    <h2>Register</h2>
    <?php if($msg != "") echo "<p class='msg'>$msg</p>"; ?>
    <form method="POST">
        <input type="text" name="username" placeholder="Username" required><br><br>
        <input type="password" name="password" placeholder="Password" required><br><br>
        <input type="password" name="password2" placeholder="Confirm Password" required><br><br>
        <button type="submit" name="register">Register</button>
    </form>
    <br>
    <p>Already have account? <a href="login.php">Login</a></p>
</div>
</body>
</html>
