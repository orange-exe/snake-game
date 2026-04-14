// Snake game javascript
// main game file - written by student
// TODO: add more features later

var canvas = document.getElementById("gameCanvas");
var ctx = canvas.getContext("2d");

// canvas size
var W = canvas.width;
var H = canvas.height;

// player stuff
var x1 = 400; // player x
var y1 = 300; // player y
var size1 = 15; // player circle size
var speed1 = 3;
var score1 = 0;

// direction vars
var dx = 0;
var dy = 0;

// is game running?
var gameRunning = false;

// snake body - array of positions
var snakeBody = [];
var bodyLength = 5; // starts with 5 segments

// food
var foodX = 0;
var foodY = 0;
var foodSize = 8;

// other players list
var otherPlayers = [];

// timer for polling server
var pollTimer = null;
var updateTimer = null;

// mouse position
var mouseX = 400;
var mouseY = 300;
var usingMouse = false;

// colors for other players (random)
var playerColors = ["#00ff88", "#ffaa00", "#00aaff", "#ff00aa", "#aaffaa"];

// -------- START GAME --------
function startGame(){
    // reset everything
    x1 = 400;
    y1 = 300;
    size1 = 15;
    score1 = 0;
    dx = 0;
    dy = -1; // start going up
    snakeBody = [];
    bodyLength = 5;
    gameRunning = true;

    // hide overlay and game over
    document.getElementById("overlay").style.display = "none";
    document.getElementById("gameOverScreen").style.display = "none";

    // place food randomly
    spawnFood();

    // start game loop
    requestAnimationFrame(gameLoop);

    // poll other players every 2 seconds
    pollTimer = setInterval(fetchOtherPlayers, 2000);

    // update server every 1 second
    updateTimer = setInterval(sendPositionToServer, 1000);
}

// -------- GAME LOOP --------
function gameLoop(){
    if(!gameRunning) return;

    update();
    draw();

    requestAnimationFrame(gameLoop);
}

// -------- UPDATE --------
function update(){
    // move with mouse if mouse is being used
    if(usingMouse){
        var angle = Math.atan2(mouseY - y1, mouseX - x1);
        dx = Math.cos(angle) * speed1;
        dy = Math.sin(angle) * speed1;
    }

    // save old position to body
    snakeBody.push({x: x1, y: y1, size: size1});
    if(snakeBody.length > bodyLength){
        snakeBody.shift(); // remove oldest
    }

    // move player
    x1 += dx;
    y1 += dy;

    // boundary collision - wrap around or stop?
    // using bounce for now
    if(x1 - size1 < 0){
        x1 = size1;
        dx = Math.abs(dx); // bounce
    }
    if(x1 + size1 > W){
        x1 = W - size1;
        dx = -Math.abs(dx);
    }
    if(y1 - size1 < 0){
        y1 = size1;
        dy = Math.abs(dy);
    }
    if(y1 + size1 > H){
        y1 = H - size1;
        dy = -Math.abs(dy);
    }

    // check food collision
    var dist = Math.sqrt((x1 - foodX)*(x1 - foodX) + (y1 - foodY)*(y1 - foodY));
    if(dist < size1 + foodSize){
        // ate food!
        score1 += 10;
        size1 += 1; // grow bigger
        bodyLength += 3; // longer tail
        document.getElementById("scoreDisplay").innerText = score1;
        spawnFood(); // new food
    }

    // check self collision (only if snake is long enough)
    if(snakeBody.length > 10){
        for(var i = 0; i < snakeBody.length - 5; i++){
            var seg = snakeBody[i];
            var d2 = Math.sqrt((x1 - seg.x)*(x1 - seg.x) + (y1 - seg.y)*(y1 - seg.y));
            if(d2 < size1 * 0.8){
                gameOver();
                return;
            }
        }
    }
}

// -------- DRAW --------
function draw(){
    // clear screen
    ctx.fillStyle = "#0d0d1a";
    ctx.fillRect(0, 0, W, H);

    // draw grid dots (background)
    ctx.fillStyle = "#1a1a3a";
    for(var gx = 0; gx < W; gx += 40){
        for(var gy = 0; gy < H; gy += 40){
            ctx.beginPath();
            ctx.arc(gx, gy, 1, 0, Math.PI*2);
            ctx.fill();
        }
    }

    // draw snake body
    for(var i = 0; i < snakeBody.length; i++){
        var seg2 = snakeBody[i];
        var alpha = (i / snakeBody.length) * 0.6 + 0.1;
        ctx.beginPath();
        ctx.arc(seg2.x, seg2.y, size1 * 0.7, 0, Math.PI*2);
        ctx.fillStyle = "rgba(100, 220, 100, " + alpha + ")";
        ctx.fill();
    }

    // draw player circle
    ctx.beginPath();
    ctx.arc(x1, y1, size1, 0, Math.PI*2);
    ctx.fillStyle = "#44ff44";
    ctx.fill();
    ctx.strokeStyle = "#00cc00";
    ctx.lineWidth = 2;
    ctx.stroke();

    // draw player name above circle
    ctx.fillStyle = "white";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";
    ctx.fillText(currentPlayer, x1, y1 - size1 - 5);

    // draw food
    ctx.beginPath();
    ctx.arc(foodX, foodY, foodSize, 0, Math.PI*2);
    ctx.fillStyle = "#ff3333";
    ctx.fill();
    ctx.strokeStyle = "#ff6666";
    ctx.lineWidth = 1;
    ctx.stroke();

    // draw other players
    for(var j = 0; j < otherPlayers.length; j++){
        var p = otherPlayers[j];
        var col = playerColors[j % playerColors.length];

        // draw body circles
        // simplified - just draw one bigger circle for other players
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = col;
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 1;
        ctx.stroke();

        // name
        ctx.fillStyle = "white";
        ctx.font = "11px Arial";
        ctx.textAlign = "center";
        ctx.fillText(p.username, p.x, p.y - p.size - 5);

        // score
        ctx.font = "10px Arial";
        ctx.fillStyle = "#aaa";
        ctx.fillText("⭐" + p.score, p.x, p.y + p.size + 14);
    }

    // draw score on canvas too
    ctx.fillStyle = "white";
    ctx.font = "14px Arial";
    ctx.textAlign = "left";
    ctx.fillText("Score: " + score1, 10, 20);
}

// -------- FOOD --------
function spawnFood(){
    // random position but not too close to edges
    foodX = Math.random() * (W - 60) + 30;
    foodY = Math.random() * (H - 60) + 30;
}

// -------- GAME OVER --------
function gameOver(){
    gameRunning = false;

    // stop timers
    clearInterval(pollTimer);
    clearInterval(updateTimer);

    // show game over screen
    document.getElementById("gameOverScreen").style.display = "flex";
    document.getElementById("finalScore").innerText = score1;

    // send final score
    sendPositionToServer();
}

// -------- SERVER COMMUNICATION --------

// send player position and score to server
function sendPositionToServer(){
    if(!gameRunning && score1 == 0) return;

    var formData = new FormData();
    formData.append("x", Math.round(x1));
    formData.append("y", Math.round(y1));
    formData.append("score", score1);
    formData.append("size", Math.round(size1));

    fetch("update_score.php", {
        method: "POST",
        body: formData
    })
    .then(function(res){ return res.json(); })
    .then(function(data){
        // update high score if server says its higher
        if(data.score !== undefined){
            var hs = document.getElementById("highScoreDisplay");
            if(data.score > parseInt(hs.innerText)){
                hs.innerText = data.score;
            }
        }
    })
    .catch(function(err){
        console.log("Error sending score: " + err);
    });
}

// get other players from server
function fetchOtherPlayers(){
    fetch("fetch_players.php")
    .then(function(res){ return res.json(); })
    .then(function(data){
        otherPlayers = data;
        updateLeaderboard();
    })
    .catch(function(err){
        console.log("Error fetching players: " + err);
    });
}

// update the side player list
function updateLeaderboard(){
    var list = document.getElementById("playerList");
    list.innerHTML = "";

    if(otherPlayers.length == 0){
        list.innerHTML = "<li>No other players</li>";
        return;
    }

    for(var k = 0; k < otherPlayers.length; k++){
        var p2 = otherPlayers[k];
        var li = document.createElement("li");
        li.innerText = p2.username + " - " + p2.score;
        list.appendChild(li);
    }
}

// -------- CONTROLS --------

// keyboard controls
document.addEventListener("keydown", function(e){
    usingMouse = false; // switch to keyboard mode

    // arrow keys
    if(e.key == "ArrowUp" || e.key == "w" || e.key == "W"){
        if(dy == 0){ // cant go opposite direction directly
            dx = 0;
            dy = -speed1;
        }
    }
    if(e.key == "ArrowDown" || e.key == "s" || e.key == "S"){
        if(dy == 0){
            dx = 0;
            dy = speed1;
        }
    }
    if(e.key == "ArrowLeft" || e.key == "a" || e.key == "A"){
        if(dx == 0){
            dx = -speed1;
            dy = 0;
        }
    }
    if(e.key == "ArrowRight" || e.key == "d" || e.key == "D"){
        if(dx == 0){
            dx = speed1;
            dy = 0;
        }
    }

    // prevent scrolling with arrow keys
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].indexOf(e.key) > -1){
        e.preventDefault();
    }
});

// mouse controls
canvas.addEventListener("mousemove", function(e){
    usingMouse = true;
    var rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

// stop mouse mode when leaving canvas
canvas.addEventListener("mouseleave", function(){
    // dont stop, keep last direction
    // usingMouse = false; // commented out - keeps moving when mouse leaves
});