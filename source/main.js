// canvas
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 400;

document.getElementById("gamecontainer").appendChild(canvas);

// гравець
const cube = {
    x: 100,
    y: 300,
    size: 50,
    color: "red",

    velocityY: 0,
    gravity: 1.0,
    jumpForce: -20,

    grounded: false
};

// земля
const groundY = 350;

// малювання куба
function drawCube() {
    ctx.fillStyle = cube.color;
    ctx.fillRect(cube.x, cube.y, cube.size, cube.size);
}

// малювання землі
function drawGround() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, groundY, canvas.width, 5);
}

// фізика
function update() {

    // gravity
    cube.velocityY += cube.gravity;

    // рух по Y
    cube.y += cube.velocityY;

    // collision із землею
    if (cube.y + cube.size >= groundY) {

        cube.y = groundY - cube.size;

        cube.velocityY = 0;

        cube.grounded = true;
    } else {
        cube.grounded = false;
    }
}

// стрибок
document.addEventListener("keydown", (event) => {

    if (["Space" , "ArrowUp", "KeyW"].includes(event.code) && cube.grounded) {

        cube.velocityY = cube.jumpForce;
    }
});

// game loop
function gameLoop() {

    // очистка
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // update
    update();

    // render
    drawGround();
    drawCube();

    requestAnimationFrame(gameLoop);
}

// старт
gameLoop();