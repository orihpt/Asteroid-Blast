const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ship = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 15,
    angle: 0,
    rotation: 0,
    speed: 0,
    thrusting: false
};

const asteroids = [];
const lasers = [];
const maxAsteroids = 10;
const laserSpeed = 7;
const asteroidSpeed = 2;
const asteroidSize = 40;

function createAsteroid() {
    const x = Math.random() < 0.5 ? 0 : canvas.width;
    const y = Math.random() < 0.5 ? 0 : canvas.height;
    const angle = Math.random() * Math.PI * 2;

    asteroids.push({
        x,
        y,
        vx: Math.cos(angle) * asteroidSpeed,
        vy: Math.sin(angle) * asteroidSpeed
    });
}

function updateShip() {
    if (ship.thrusting) {
        ship.x += Math.cos(ship.angle) * ship.speed;
        ship.y += Math.sin(ship.angle) * ship.speed;
    }
    ship.angle += ship.rotation;
}

function drawShip() {
    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);

    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-15, 10);
    ctx.lineTo(-15, -10);
    ctx.closePath();
    ctx.fillStyle = 'white';
    ctx.fill();

    ctx.restore();
}

function updateAsteroids() {
    for (let asteroid of asteroids) {
        asteroid.x += asteroid.vx;
        asteroid.y += asteroid.vy;

        if (asteroid.x < 0) asteroid.x += canvas.width;
        if (asteroid.y < 0) asteroid.y += canvas.height;
        if (asteroid.x > canvas.width) asteroid.x -= canvas.width;
        if (asteroid.y > canvas.height) asteroid.y -= canvas.height;
    }
}

function drawAsteroids() {
    for (let asteroid of asteroids) {
        ctx.beginPath();
        ctx.arc(asteroid.x, asteroid.y, asteroidSize, 0, Math.PI * 2);
        ctx.fillStyle = 'gray';
        ctx.fill();
    }
}

function gameloop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updateShip();
    drawShip();

    updateAsteroids();
    drawAsteroids();

    requestAnimationFrame(gameloop);
}

for (let i = 0; i < maxAsteroids; i++) {
    createAsteroid();
}

gameloop();

window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp') ship.thrusting = true;
    if (e.code === 'ArrowLeft') ship.rotation = -0.1;
    if (e.code === 'ArrowRight') ship.rotation = 0.1;
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowUp') ship.thrusting = false;
    if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') ship.rotation = 0;
});