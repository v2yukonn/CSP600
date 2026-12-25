// js/app.js - Multi-View UI Controller, Rule-Based Engine Fetch & Three.js Physics Simulator

// =========================================================================
// 1. GLOBAL APPLICATION STATE
// =========================================================================
let activeIntent = 'all';
let activeFormat = 'all';
let cachedCollectionItems = [];
let cachedOtherItems = [];
let currentExhibit = null;
let previousView = 'collections';
const exploredLandmarks = new Set([1]);

// Three.js & Pendulum Physics Variables
let scene, camera, renderer, controls, animFrameId;
let swingPivotGroup = null;
let isPhysicsSwing = false;
let swingAngle = 0.35;      // Initial angle in radians
let swingVelocity = 0.0;    // Angular velocity
const gravityFactor = 0.0045;
const dampingFactor = 0.996;

// =========================================================================
// 2. INITIALIZE NAVIGATION & EVENT LISTENERS
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    loadCollectionsData();

    // Top Navigation Bar Links
    document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const target = el.getAttribute('data-nav');
            switchView(target);
        });
    });

    // Hero "Begin Exploration" Button -> Opens Map View
    document.getElementById('hero-begin-btn').addEventListener('click', () => {
        switchView('map');
    });

    // Landing Page Pathway Cards -> Activates Rule R1-R4 and opens Collections View
    document.querySelectorAll('.pathway-card').forEach(card => {
        card.addEventListener('click', () => {
            const selectedIntent = card.getAttribute('data-launch-intent');
            activeIntent = selectedIntent;

            // Sync the active pill button inside Collections View
            const intentPills = document.querySelectorAll('#collections-intent-pills .cat-pill');
            intentPills.forEach(p => {
                p.classList.toggle('active', p.getAttribute('data-intent') === selectedIntent);
            });

            loadCollectionsData();
            switchView('collections');
        });
    });

    // Landing Page Quick 3D Artifact Buttons -> Opens corresponding 3D Material Exhibit
    document.querySelectorAll('[data-open-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-open-id');
            previousView = 'landing';
            openMaterialView(id);
        });
    });

    // Community Map Nodes -> Tracks progress, turns node brown, & opens Material Exhibit
    document.querySelectorAll('.map-node').forEach(node => {
        node.addEventListener('click', () => {
            const id = parseInt(node.getAttribute('data-id'), 10);
            if (id <= 4) {
                exploredLandmarks.add(id);
                updateMapProgress();
            }
            
            // Turn the grey circle brown permanently for this session
            node.classList.add('explored'); 
            
            previousView = 'map';
            openMaterialView(id);
        });
    });

    // Collections Category Intent Pills (Rules R1 - R4)
    const intentPills = document.querySelectorAll('#collections-intent-pills .cat-pill');
    intentPills.forEach(pill => {
        pill.addEventListener('click', () => {
            intentPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeIntent = pill.getAttribute('data-intent');
            loadCollectionsData();
        });
    });

    // Collections Format Chips (Rule R5)
    const formatChips = document.querySelectorAll('#collections-format-btns .fmt-chip');
    formatChips.forEach(chip => {
        chip.addEventListener('click', () => {
            formatChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeFormat = chip.getAttribute('data-format');
            loadCollectionsData();
        });
    });

    // Collections Live Search Input
    document.getElementById('archive-search-input').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        filterCollectionsBySearch(query);
    });

    // Material Page Back Button
    document.getElementById('material-back-btn').addEventListener('click', (e) => {
        e.preventDefault();
        switchView(previousView);
    });

    // Material Page "Launch 3D Viewer / Physics Simulator" Button
    document.getElementById('launch-3d-btn').addEventListener('click', () => {
        if (currentExhibit) {
            open3DCanvasView(currentExhibit);
        }
    });

    // 3D Canvas Exit Button
    document.getElementById('exit-canvas-btn').addEventListener('click', () => {
        cleanupThreeCanvas();
        switchView('material');
    });

    // Tibow Physics Simulator Buttons
    document.getElementById('btn-push-swing').addEventListener('click', () => {
        swingVelocity += (swingVelocity >= 0 ? 0.032 : -0.032);
    });

    document.getElementById('btn-dampen-swing').addEventListener('click', () => {
        swingVelocity *= 0.25;
        swingAngle *= 0.5;
    });

    window.addEventListener('resize', onCanvasResize);
});

// =========================================================================
// 3. MULTI-VIEW ROUTER (Switches cleanly between the 5 UI Mockup Screens)
// =========================================================================
function switchView(viewName) {
    const views = ['landing', 'map', 'collections', 'material', 'canvas'];
    views.forEach(v => {
        document.getElementById(`view-${v}`).classList.add('hidden');
    });

    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    // Hide main navbar on Material & 3D Canvas views to match mockup headers
    const mainNav = document.getElementById('main-navbar');
    if (viewName === 'material' || viewName === 'canvas') {
        mainNav.classList.add('hidden');
    } else {
        mainNav.classList.remove('hidden');
    }

    // Highlight active nav item
    document.querySelectorAll('.nav-links .nav-item').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-nav') === viewName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateMapProgress() {
    const count = exploredLandmarks.size;
    document.getElementById('landmark-counter').textContent = `${count} / 4`;
    document.getElementById('landmark-bar').style.width = `${(count / 4) * 100}%`;
}

// =========================================================================
// 4. COLLECTIONS VIEW & RULE-BASED INTENT ENGINE (Mode 1: Rules R1 - R5)
// =========================================================================
async function loadCollectionsData() {
    try {
        const url = `api/recommend.php?action=intent&intent=${encodeURIComponent(activeIntent)}&format=${encodeURIComponent(activeFormat)}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.status === 'success') {
            cachedCollectionItems = data.recommendations || [];
            cachedOtherItems = data.others || [];

            renderCollectionGrid(document.getElementById('collections-grid'), cachedCollectionItems, false);

            const othersWrapper = document.getElementById('collections-others-wrapper');
            if (cachedOtherItems.length > 0) {
                othersWrapper.classList.remove('hidden');
                renderCollectionGrid(document.getElementById('collections-others-grid'), cachedOtherItems, false);
            } else {
                othersWrapper.classList.add('hidden');
            }
        }
    } catch (err) {
        console.error('Error loading collections:', err);
    }
}

function filterCollectionsBySearch(query) {
    if (!query) {
        renderCollectionGrid(document.getElementById('collections-grid'), cachedCollectionItems, false);
        return;
    }
    const filtered = cachedCollectionItems.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.tags.toLowerCase().includes(query) ||
        item.short_description.toLowerCase().includes(query)
    );
    renderCollectionGrid(document.getElementById('collections-grid'), filtered, false);
}

function renderCollectionGrid(container, items, isRelatedSection) {
    container.innerHTML = '';

    if (!items || items.length === 0) {
        container.innerHTML = `<p style="color:#6e675f;">No archive materials match this filter.</p>`;
        return;
    }

    items.forEach(item => {
        const is3D = item.media_type === '3D Model';
        const badgeLabel = is3D
            ? (item.title.toLowerCase().includes('tibow') ? 'Interactive 3D Sim' : 'GLB 3D')
            : '2D Record';
        const ruleExplanation = isRelatedSection ? item.rule_explanation : item.match_reason;
        const fallbackImg = createArtworkSVG(item.title, item.category, is3D);

        const card = document.createElement('article');
        card.className = 'collection-card';
        card.innerHTML = `
            <div class="col-card-thumb">
                <img src="${item.thumbnail_path}" alt="${item.title}" onerror="this.onerror=null; this.src='${fallbackImg}';">
                <span class="col-card-badge">${badgeLabel}</span>
                <span class="col-card-score">Score: ${item.rule_score}</span>
            </div>
            <div class="col-card-body">
                <span class="col-card-cat">${item.category}</span>
                <h3 class="col-card-title">${item.title}</h3>
                <p class="col-card-desc">${item.short_description}</p>
                <div class="col-card-rule">${ruleExplanation}</div>
            </div>
        `;

        card.addEventListener('click', () => {
            if (!isRelatedSection) previousView = 'collections';
            openMaterialView(item.id);
        });

        container.appendChild(card);
    });
}

// =========================================================================
// 5. MATERIAL VIEW & RULE R6 TAG-INTERSECTION RECOMMENDATIONS
// =========================================================================
async function openMaterialView(itemId) {
    try {
        const res = await fetch(`api/recommend.php?action=related&id=${itemId}`);
        const data = await res.json();
        if (data.status !== 'success') return;

        const item = data.current_item;
        currentExhibit = item;
        const is3D = item.media_type === '3D Model';
        const isTibow = item.title.toLowerCase().includes('tibow');

        // Populate Material Sheet Header & Content
        document.getElementById('mat-kicker').textContent = `${item.category} / ${item.media_type}`;
        document.getElementById('mat-title').textContent = item.title;
        document.getElementById('mat-subtitle').textContent = item.short_description;
        document.getElementById('mat-full-text').textContent = item.full_content;

        // Hero Preview Image & 3D Launch Button
        const heroImg = document.getElementById('mat-hero-img');
        const fallbackHero = createArtworkSVG(item.title, item.category, is3D);
        heroImg.onerror = () => { heroImg.src = fallbackHero; };
        heroImg.src = item.thumbnail_path;

        const overlay3D = document.getElementById('mat-3d-overlay');
        const launchBtn = document.getElementById('launch-3d-btn');
        const launchSub = document.getElementById('mat-launch-subtext');

        if (is3D) {
            overlay3D.classList.remove('hidden');
            launchBtn.innerHTML = isTibow
                ? '&#10022; Launch 3D Physics Simulator'
                : '&#9651; Launch 3D Viewer';
            launchSub.textContent = isTibow
                ? 'INTERACTIVE KINETIC PENDULUM SIMULATION'
                : 'INTERACTIVE THREE.JS / WEBGL ARTIFACT';
        } else {
            overlay3D.classList.add('hidden');
        }

        // Metadata Tags
        const tagsContainer = document.getElementById('mat-tags-list');
        tagsContainer.innerHTML = (item.tag_list || [])
            .map(t => `<span class="tag-pill">#${t}</span>`)
            .join('');

        // Rule R6 Related Materials Grid
        document.getElementById('mat-r6-explanation').textContent = data.rule_triggered;
        renderCollectionGrid(document.getElementById('mat-related-grid'), data.related_recommendations, true);

        switchView('material');
    } catch (err) {
        console.error('Error opening material exhibit:', err);
    }
}

// =========================================================================
// 6. FULLSCREEN 3D CANVAS VIEW (Matches Sky-Blue / Mint-Green Mockup + Physics)
// =========================================================================
function open3DCanvasView(item) {
    switchView('canvas');

    const isTibow = item.title.toLowerCase().includes('tibow');
    isPhysicsSwing = isTibow;

    document.getElementById('canvas-header-title').textContent = isTibow
        ? `${item.title} — 3D Physics Viewer`
        : `${item.title} — 3D Viewer`;

    document.getElementById('canvas-status-pill').innerHTML = isTibow
        ? '&#9679; PHYSICS ENGINE ACTIVE'
        : '&#9679; 3D WEBGL VIEWER ACTIVE';

    // Show or hide bottom Push/Dampen buttons
    const physControls = document.getElementById('tibow-physics-controls');
    physControls.classList.toggle('hidden', !isTibow);

    initFullscreenThreeJS(item);
}

function initFullscreenThreeJS(item) {
    cleanupThreeCanvas();

    const mount = document.getElementById('webgl-mount');
    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || (window.innerHeight - 54);

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1e2124);
    scene.fog = new THREE.FogExp2(0x1e2124, 0.035);

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 2.2, 6.2);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    
    // FIX 1: These two lines restore .glb colors and textures!
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    
    mount.appendChild(renderer.domElement);

    // FIX 2: OrbitControls now loads perfectly for ALL models
    if (THREE.OrbitControls) {
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.target.set(0, 0.5, 0);
    }

    // Lighting with shadows
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x7cf29c, 1.1);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e5, 1.6);
    sunLight.position.set(6, 12, 8);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const groundGeo = new THREE.PlaneGeometry(80, 80);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x363a40, roughness: 0.9, metalness: 0.1 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.4;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Reset physics state
    swingAngle = 0.38;
    swingVelocity = 0.0;
    swingPivotGroup = null;

    // =========================================================
    // SPATIAL RAYCASTING ALGORITHM
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const inspectorContent = document.getElementById('inspector-content');

    renderer.domElement.addEventListener('pointerdown', (event) => {
        // Step 1: Convert screen click to Normalized Device Coordinates (-1 to +1)
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        // Step 2: Project the mathematical ray from the camera
        raycaster.setFromCamera(mouse, camera);

        // Step 3: Check for geometric intersections
        const intersects = raycaster.intersectObjects(scene.children, true);

        if (intersects.length > 0) {
            // Filter out clicks on the ground plane
            const hit = intersects.find(i => i.object.geometry.type !== 'PlaneGeometry');
            
            if (hit) {
                const hitY = hit.point.y; // Extract the exact vertical coordinate
                const hitX = hit.point.x.toFixed(3);
                const hitZ = hit.point.z.toFixed(3);
                
                let loreTitle = "";
                let loreDesc = "";

                // =========================================================
                // SPATIAL Y-AXIS MAPPING (Jerunei Lore by Height)
                // =========================================================
                if (hitY > 0.5) {
                    loreTitle = "UPPER TIER (ROYAL RESTING PLACE)";
                    loreDesc = "The hollowed top cavity of the belian pole. Historically, this section housed the bones or imported ceramic jars containing the remains of Melanau aristocracy.";
                } else if (hitY >= -0.5 && hitY <= 0.5) {
                    loreTitle = "MIDDLE TIER (SPIRITUAL MOTIFS)";
                    loreDesc = "Features intricate traditional carvings of mythological creatures and vines. These motifs act as spiritual guardians to protect the soul of the deceased.";
                } else {
                    loreTitle = "LOWER TIER (FOUNDATION & SACRIFICE)";
                    loreDesc = "The heavy structural base of the ironwood pole. According to historical Melanau folklore, erecting this massive foundation sometimes involved solemn ritual sacrifices.";
                }

                // Inject data into the UI Inspector (Math + Lore)
                inspectorContent.innerHTML = `
                    <div style="color: #c89d54; font-weight: 700; margin-bottom: 4px; letter-spacing: 1px; font-size: 0.85rem;">
                        ${loreTitle}
                    </div>
                    <div style="color: #d8cfc6; font-size: 0.8rem; line-height: 1.4; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 10px;">
                        ${loreDesc}
                    </div>
                    <div style="color: #7a8c9c; font-size: 0.7rem; font-family: monospace; text-transform: uppercase;">
                        Raycast Vector: [X: ${hitX}, Y: ${hitY.toFixed(3)}, Z: ${hitZ}]
                    </div>
                `;
            }
        } else {
            inspectorContent.innerHTML = `<span style="color: #9ab0c2; font-style: italic;">No spatial data detected at this coordinate.</span>`;
        }
    });

    // =========================================================
    // GLB ASSET LOADER
    // =========================================================
    const loader = new THREE.GLTFLoader();
    const modelUrl = item.asset_path || (isPhysicsSwing ? 'assets/models/tibow.glb' : 'assets/models/jerunei.glb');

    if (modelUrl) {
        loader.load(
            modelUrl,
            (gltf) => {
                const model = gltf.scene;
                
                model.traverse(node => {
                    if (node.isMesh) {
                        node.castShadow = true;
                        node.receiveShadow = true;
                    }
                });

                // Auto-center and auto-scale logic
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                const scale = 3.0 / (Math.max(size.x, size.y, size.z) || 1);
                model.scale.setScalar(scale);
                model.position.sub(center.multiplyScalar(scale));

                if (isPhysicsSwing) {
                    swingPivotGroup = new THREE.Group();
                    swingPivotGroup.position.set(0, 1.85, 0);
                    model.position.y -= 1.85;                 
                    swingPivotGroup.add(model);
                    scene.add(swingPivotGroup);
                } else {
                    scene.add(model);
                }
            },
            undefined,
            (error) => {
                console.warn('Failed to load GLB file. Loading Procedural Fallback:', error);
                const procModel = buildMockupProcedural3D(item.title);
                scene.add(procModel);
            }
        );
    } else {
        const procModel = buildMockupProcedural3D(item.title);
        scene.add(procModel);
    }

    // =========================================================
    // RENDER LOOP (Physics & Camera)
    // =========================================================
    function animate() {
        animFrameId = requestAnimationFrame(animate);

        // Tibow Pendulum Physics
        if (isPhysicsSwing && swingPivotGroup) {
            const angularAcceleration = -gravityFactor * Math.sin(swingAngle);
            swingVelocity += angularAcceleration;
            swingVelocity *= dampingFactor;
            swingAngle += swingVelocity;
            swingPivotGroup.rotation.x = swingAngle;
        } 

        if (controls) controls.update();
        renderer.render(scene, camera);
    }
    animate();
}


function buildMockupProcedural3D(title) {
    const root = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x9e8264, roughness: 0.75 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x6e553b, roughness: 0.8 });
    const rattanMat = new THREE.MeshStandardMaterial({ color: 0xc8a97e, roughness: 0.6 });

    const lower = title.toLowerCase();

    if (lower.includes('tibow')) {
        // Exact A-frame scaffolding + swinging pendulum from UI-3D Canvas mockup
        const poleGeo = new THREE.CylinderGeometry(0.06, 0.08, 3.6, 16);

        const p1 = new THREE.Mesh(poleGeo, woodMat);
        p1.position.set(-1.1, 0.2, 0.55);
        p1.rotation.x = -0.18;
        p1.castShadow = true;

        const p2 = new THREE.Mesh(poleGeo, woodMat);
        p2.position.set(-1.1, 0.2, -0.55);
        p2.rotation.x = 0.18;
        p2.castShadow = true;

        const p3 = new THREE.Mesh(poleGeo, woodMat);
        p3.position.set(1.1, 0.2, 0.55);
        p3.rotation.x = -0.18;
        p3.castShadow = true;

        const p4 = new THREE.Mesh(poleGeo, woodMat);
        p4.position.set(1.1, 0.2, -0.55);
        p4.rotation.x = 0.18;
        p4.castShadow = true;

        const topBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 16), darkWoodMat);
        topBeam.rotation.z = Math.PI / 2;
        topBeam.position.set(0, 1.85, 0);
        topBeam.castShadow = true;

        // Swinging Pivot Group
        swingPivotGroup = new THREE.Group();
        swingPivotGroup.position.set(0, 1.85, 0);

        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.2, 10), rattanMat);
        rope.position.y = -1.1;
        rope.castShadow = true;

        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20), rattanMat);
        seat.rotation.z = Math.PI / 2;
        seat.position.y = -2.2;
        seat.castShadow = true;

        swingPivotGroup.add(rope, seat);
        root.add(p1, p2, p3, p4, topBeam, swingPivotGroup);
    } else if (lower.includes('jerunei')) {
        // Carved Ironwood Burial Totem Pillar
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 3.1, 24), darkWoodMat);
        pillar.position.y = 0.15;
        pillar.castShadow = true;
        const band1 = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 12, 24), rattanMat);
        band1.rotation.x = Math.PI / 2;
        band1.position.y = 0.9;
        const band2 = band1.clone();
        band2.position.y = -0.3;
        root.add(pillar, band1, band2);
    } else if (lower.includes('terendak')) {
        // Woven Conical Sun Hat
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.65, 1.05, 36, 1, true), rattanMat);
        cone.material.side = THREE.DoubleSide;
        cone.position.y = 0.3;
        cone.castShadow = true;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.045, 12, 48), darkWoodMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = -0.22;
        root.add(cone, rim);
    } else {
        // Belum Spirit Effigy Carving
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.6, 18), woodMat);
        torso.position.y = -0.1;
        torso.castShadow = true;
        const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 2), rattanMat);
        head.position.y = 1.05;
        head.castShadow = true;
        root.add(torso, head);
    }

    return root;
}

function onCanvasResize() {
    if (!renderer || !camera) return;
    const mount = document.getElementById('webgl-mount');
    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || (window.innerHeight - 54);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function cleanupThreeCanvas() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    if (renderer && renderer.domElement) {
        renderer.dispose();
        renderer.domElement.remove();
    }
    scene = null;
    camera = null;
    renderer = null;
    controls = null;
    swingPivotGroup = null;
}

// =========================================================================
// 7. VISUAL ARTWORK FALLBACK GENERATOR (For Missing .jpg Files)
// =========================================================================
function createArtworkSVG(title, category, is3D) {
    const bg1 = is3D ? '#2d3b36' : '#3d2e21';
    const bg2 = is3D ? '#1a2421' : '#241a12';
    
    const cleanTitle = title.substring(0, 32);
    const cleanCat = category.toUpperCase();
    
    const rawSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${bg1}"/>
                <stop offset="100%" stop-color="${bg2}"/>
            </linearGradient>
        </defs>
        <rect width="600" height="360" fill="url(#g)"/>
        <circle cx="300" cy="180" r="110" fill="none" stroke="#c89d54" stroke-opacity="0.25" stroke-width="1.5"/>
        <text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#c89d54" font-family="sans-serif" font-size="11" font-weight="bold" letter-spacing="2">${cleanCat}</text>
        <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="18">${cleanTitle}</text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawSvg)}`;
}
