import { Jelly } from './Jelly.js';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const permissionBtn = document.getElementById('permission-btn');

let width, height;
let jellies = [];
let gravityX = 0;
let gravityY = 9.8; // Standard gravity
let lastTime = 0;
const damping = 0.98;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    // Position jellies side-by-side in center
    if (jellies.length === 0) {
        initJellies();
    }
}

function initJellies() {
    const radius = Math.min(width, height) * 0.15;
    jellies = [
        new Jelly(width * 0.35, height * 0.5, radius, '#e94560'),
        new Jelly(width * 0.65, height * 0.5, radius, '#0f3460')
    ];
}

function handleMotion(event) {
    if (event.accelerationIncludingGravity) {
        // Adjust for screen orientation if necessary, but basic XY mapping for now
        // On iOS/Android, X/Y axes might need flipping or scaling
        gravityX = event.accelerationIncludingGravity.x * 2.5; 
        gravityY = -event.accelerationIncludingGravity.y * 2.5; // Y is inverted in canvas vs accelerometer
    }
}

async function requestPermission() {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        try {
            const permission = await DeviceMotionEvent.requestPermission();
            if (permission === 'granted') {
                window.addEventListener('devicemotion', handleMotion);
                permissionBtn.style.display = 'none';
            }
        } catch (error) {
            console.error('Error requesting motion permission:', error);
        }
    } else {
        // Non-iOS or older browser
        window.addEventListener('devicemotion', handleMotion);
        permissionBtn.style.display = 'none';
    }
}

function loop(timestamp) {
    const dt = Math.min((timestamp - lastTime) / 1000, 0.032); // Cap dt to avoid explosion
    lastTime = timestamp;

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    for (const jelly of jellies) {
        jelly.update(dt * 50, gravityX, gravityY, damping, width, height);
        jelly.draw(ctx);
    }

    requestAnimationFrame(loop);
}

// Check if permission is needed (iOS 13+)
if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
    permissionBtn.style.display = 'block';
    permissionBtn.addEventListener('click', requestPermission);
} else {
    window.addEventListener('devicemotion', handleMotion);
}

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(loop);
