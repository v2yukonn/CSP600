// Database of 4 test artifacts in the spatial coordinate system
const archiveNodes = [
    { id: 1, x: 1500, y: 1200, rule: "R1", title: "The Tibow Swing", desc: "A 30-foot bamboo swing used during the Pesta Kaul festival.", icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M4 12h6M14 12h6"/>' },
    { id: 2, x: 1800, y: 1700, rule: "R2", title: "Terendak Hat", desc: "Conical sun hat intricately woven from sago and nipah leaves.", icon: '<path d="M2 19L12 4l10 15H2z"/>' },
    { id: 3, x: 1100, y: 1600, rule: "R3", title: "Jerunei Pole", desc: "Belian wood burial totem historically reserved for aristocracy.", icon: '<path d="M7 22V2h10v20M5 22h14M12 2v20"/>' },
    { id: 4, x: 1900, y: 1000, rule: "R4", title: "Belum Carving", desc: "Sago pith carving utilized by the A-Bayoh to diagnose illnesses.", icon: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>' }
];

// Physics Engine State
let playerX = 1500, playerY = 1500;
let vx = 0, vy = 0;
const accel = 0.8;
const friction = 0.85;
const keys = { w: false, a: false, s: false, d: false };

let gameActive = false;
let nearbyNode = null;
let clearedCount = 0;

// Canvas Setup
const mapSize = 3000;
const fogCanvas = document.getElementById('fog-canvas');
const ctx = fogCanvas.getContext('2d');
fogCanvas.width = mapSize;
fogCanvas.height = mapSize;

function initArchiveGame() {
    document.getElementById('game-start-overlay').style.display = 'none';
    gameActive = true;
    archiveNodes.forEach(n => n.cleared = false);
    
    const container = document.getElementById('node-container');
    container.innerHTML = ''; 
    
    archiveNodes.forEach(node => {
        const el = document.createElement('div');
        el.className = 'game-node';
        el.id = `node-${node.id}`;
        el.style.left = node.x + 'px';
        el.style.top = node.y + 'px';
        el.innerHTML = `
            <span class="brass-core"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${node.icon}</svg></span>
            <span class="node-ink-tag">${node.title.toUpperCase()}</span>
        `;
        container.appendChild(el);
    });

    drawInitialFog();
    requestAnimationFrame(gameLoop);
}

function drawInitialFog() {
    ctx.globalCompositeOperation = 'source-over';
    // Lightened the alpha from 0.95 to 0.82 to make the map slightly visible beneath
    ctx.fillStyle = 'rgba(35, 28, 22, 0.82)'; 
    ctx.fillRect(0, 0, mapSize, mapSize);
}

// Key Listeners
window.addEventListener('keydown', e => {
    const key = e.key.toLowerCase();
    if(keys.hasOwnProperty(key)) keys[key] = true;
    if(key === 'e' && nearbyNode) interactWithNode();
});
window.addEventListener('keyup', e => {
    const key = e.key.toLowerCase();
    if(keys.hasOwnProperty(key)) keys[key] = false;
});

// The Main Kinematic Loop
function gameLoop() {
    if (!gameActive) return;

    // Apply Acceleration
    if (keys.w) vy -= accel;
    if (keys.s) vy += accel;
    if (keys.a) vx -= accel;
    if (keys.d) vx += accel;

    // Apply Friction (Inertia)
    vx *= friction;
    vy *= friction;

    // Update coordinates, clamped to map bounds
    playerX = Math.max(200, Math.min(mapSize - 200, playerX + vx));
    playerY = Math.max(200, Math.min(mapSize - 200, playerY + vy));

    // Hardware-accelerated camera translation
    const mapEl = document.getElementById('massive-map');
    const viewport = document.getElementById('game-viewport');
    const offsetX = (viewport.offsetWidth / 2) - playerX;
    const offsetY = (viewport.offsetHeight / 2) - playerY;
    mapEl.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;

    runCollisionAndCompass();
    requestAnimationFrame(gameLoop);
}

// Euclidean Collision & Trigonometry
function runCollisionAndCompass() {
    let closestUnclearedDist = Infinity;
    let closestUnclearedNode = null;
    
    let closestOverallDist = Infinity;
    let closestOverallNode = null;

    archiveNodes.forEach(node => {
        const dist = Math.sqrt(Math.pow(node.x - playerX, 2) + Math.pow(node.y - playerY, 2));
        
        // 1. Find nearest UNCLEARED node for the Compass
        if (!node.cleared && dist < closestUnclearedDist) {
            closestUnclearedDist = dist;
            closestUnclearedNode = node;
        }
        
        // 2. Find nearest ANY node for Re-Interaction
        if (dist < closestOverallDist) {
            closestOverallDist = dist;
            closestOverallNode = node;
        }
    });

    // Interaction Radius Check
    if (closestOverallDist < 120) {
        nearbyNode = closestOverallNode;
    } else {
        nearbyNode = null;
    }

    // Dynamic UI Prompt
    const prompt = document.getElementById('interaction-prompt');
    if (nearbyNode) {
        prompt.classList.remove('hidden');
        prompt.innerHTML = nearbyNode.cleared ? `Press <strong>[E]</strong> to Review` : `Press <strong>[E]</strong> to Inspect`;
    } else {
        prompt.classList.add('hidden');
    }

    // Compass points ONLY to uncleared artifacts
    const compass = document.getElementById('compass-arrow');
    if (closestUnclearedNode) {
        compass.style.opacity = '1';
        const angle = Math.atan2(closestUnclearedNode.y - playerY, closestUnclearedNode.x - playerX);
        compass.style.transform = `rotate(${angle}rad)`;
    } else {
        compass.style.opacity = '0'; 
    }
}

// Alpha Compositing (Clearing the Fog)
function interactWithNode() {
    // Only run the Fog masking & Counter math if it's a NEW discovery
    if (!nearbyNode.cleared) {
        nearbyNode.cleared = true;
        clearedCount++;
        
        document.getElementById('game-counter').innerText = `${clearedCount} / ${archiveNodes.length}`;
        document.getElementById('landmark-bar').style.width = `${(clearedCount / archiveNodes.length) * 100}%`;
        document.getElementById(`node-${nearbyNode.id}`).classList.add('cleared');
        
        ctx.globalCompositeOperation = 'destination-out';
        const gradient = ctx.createRadialGradient(nearbyNode.x, nearbyNode.y, 50, nearbyNode.x, nearbyNode.y, 350);
        gradient.addColorStop(0, 'rgba(0,0,0,1)');
        gradient.addColorStop(0.6, 'rgba(0,0,0,0.8)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(nearbyNode.x, nearbyNode.y, 350, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
    }

    // ALWAYS update the sidebar on interaction
    document.getElementById('fn-rule').innerText = `RULE ${nearbyNode.rule}`;
    document.getElementById('fn-title').innerText = nearbyNode.title;
    document.getElementById('fn-desc').innerText = nearbyNode.desc;
    
    const launchBtn = document.getElementById('fn-launch-btn');
    launchBtn.setAttribute('data-open-id', nearbyNode.id);
    launchBtn.classList.remove('hidden');
}

function resetArchiveGame() {
    clearedCount = 0;
    document.getElementById('game-counter').innerText = `0 / ${archiveNodes.length}`;
    document.getElementById('landmark-bar').style.width = `0%`;
    
    document.getElementById('fn-rule').innerText = "AWAITING DISCOVERY";
    document.getElementById('fn-title').innerText = "Unknown Artifact";
    document.getElementById('fn-desc').innerText = "Navigate the delta and press [E] near an obscured waypoint.";
    document.getElementById('fn-launch-btn').classList.add('hidden');

    playerX = 1500; playerY = 1500; vx = 0; vy = 0;
    
    drawInitialFog();
    archiveNodes.forEach(node => {
        node.cleared = false;
        document.getElementById(`node-${node.id}`).classList.remove('cleared');
    });
}