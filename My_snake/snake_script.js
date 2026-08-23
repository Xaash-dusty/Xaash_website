const field = document.getElementById("field");
const ctx = field.getContext("2d");

field.width = window.innerWidth * 0.7;
field.height = window.innerHeight * 0.9;

let snakeX = 10;
let snakeY = 15;

ctx.fillStyle = "#1a2326";
ctx.fillRect(snakeX, snakeY, 20, 20);

document.addEventListener('keydown', (e) => {
    console.log(e.key);
    if (e.key === 'ArrowDown') snakeY += 5;
})