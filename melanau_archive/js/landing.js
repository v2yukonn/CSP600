// js/landing.js - Interactive Landing Page Engine
// Features: Constellation Canvas, Mini Three.js Artifact Turntable,
// Synthesized Web Audio River Soundscape, Flip Cards, Glossary,
// Trial of Adat Quiz, Archive Roulette, Timeline & Scroll Effects.

(function () {
    let isLandingActive = true;
    let heroAnimId = null;
    let fireflyAnimId = null;

    // -----------------------------------------------------------------
    // 1. VERIFIED CULTURAL DATA (Dayang Kiyew / Sirat Tadan / Illness DROPPED)
    // -----------------------------------------------------------------
    const HERO_MODELS = {
        1: {
            id: 1,
            title: 'The Tibow Swing',
            sub: 'Giant Pesta Kaul kinetic pendulum ritual',
            glb: 'assets/models/tibow.glb',
            type: 'tibow'
        },
        2: {
            id: 2,
            title: 'The Terendak Hat',
            sub: 'Iconic woven conical Melanau sun hat',
            glb: 'assets/models/terendak.glb',
            type: 'terendak'
        },
        3: {
            id: 3,
            title: 'The Jerunei Pole',
            sub: 'Carved belian burial monument for aristocracy',
            glb: 'assets/models/jerunei.glb',
            type: 'jerunei'
        },
        4: {
            id: 4,
            title: 'Belum Spirit Effigy',
            sub: 'Carved vessel used in A-Bayoh healing rituals',
            glb: 'assets/models/belum.glb',
            type: 'belum'
        }
    };

    const QUIZ_QUESTIONS = [
        {
            q: 'During a village gathering, someone mocks animals and disrupts communal peace. Under Melanau Adat law, what does this act of disrespect invite?',
            opts: [
                { text: 'Tulah — immediate misfortune or disaster', ok: true },
                { text: 'Pesta Kaul — a harvest celebration', ok: false },
                { text: 'Baju Baban — a royal garment blessing', ok: false }
            ],
            explain: 'Correct! Tulah covers acts of serious disrespect (like mocking animals or disrupting shared environments), viewed as a catalyst for immediate misfortune.'
        },
        {
            q: 'In Melanau folklore, what happens when a village breaks a severe taboo and triggers Baliw?',
            opts: [
                { text: 'They must weave extra Terendak hats', ok: false },
                { text: 'Celestial guardians turn offenders into stone or animals', ok: true },
                { text: 'The Tibow swing stops moving permanently', ok: false }
            ],
            explain: 'Baliw is a severe curse brought by celestial guardians for broken taboos—permanently turning offenders or an entire village into stone or animals.'
        },
        {
            q: 'Which authentic Melanau shamanic ritual uses gandang drumming, chants, and carved belum effigies to heal illness?',
            opts: [
                { text: 'A-Bayoh', ok: true },
                { text: 'Seraheng', ok: false },
                { text: 'Linut', ok: false }
            ],
            explain: 'A-Bayoh is the traditional Melanau healing ceremony performed by a shaman (a-bayoh) to appease spirits (ipok) causing illness.'
        },
        {
            q: 'In traditional Melanau afterlife cosmology, who greets departing souls at the boundary of Likou A-Matay (Land of the Dead)?',
            opts: [
                { text: 'The Tibow Builders', ok: false },
                { text: 'Balou Aded (Balew Aded)', ok: true },
                { text: 'The Coastal River Merchants', ok: false }
            ],
            explain: 'Balou Aded ("Widow Aded") is documented in classic Melanau ethnography as the spirit guardian stationed at the threshold of Likou A-Matay.'
        }
    ];

    const ROULETTE_ITEMS = [
        { cat: '3D KINETIC RITUAL', title: 'The Tibow Swing', desc: 'Simulate angular pendulum momentum of Mukah’s towering Kaul swing.', id: 1 },
        { cat: '3D CRAFTSMANSHIP', title: 'The Terendak Hat', desc: 'Inspect woven conical geometry designed for tropical river work.', id: 2 },
        { cat: '3D MONUMENT', title: 'The Jerunei Pole', desc: 'Use Y-axis raycasting to decode upper, middle, and lower burial tiers.', id: 3 },
        { cat: '3D HEALING EFFIGY', title: 'Belum Carving', desc: 'Explore spirit-diagnosing carvings crafted for traditional healing.', id: 4 },
        { cat: 'HEALING RITUAL', title: 'A-Bayoh Ritual', desc: 'Discover shamanic chanting, gandang rhythms, and spirit appeasement.', intent: 'spiritual_healing', search: 'bayoh' },
        { cat: 'AFTERLIFE COSMOLOGY', title: 'Likou A-Matay & Balou Aded', desc: 'Learn about the Land of the Dead and its threshold spirit guardian.', intent: 'spiritual_healing', search: 'matay' },
        { cat: 'COASTAL FESTIVAL', title: 'Pesta Kaul', desc: 'Annual purification gathering marked by the ornate seraheng pole.', intent: 'festivals_community', search: 'kaul' },
        { cat: 'ARCHITECTURE', title: 'Melanau Tall House', desc: 'Multi-level fortified communal dwelling documented in Kampung Sok, Matu.', intent: 'architecture_folklore', search: 'tall' }
    ];


    // -----------------------------------------------------------------
    // 2. INIT ON DOM READY + VIEW VISIBILITY OBSERVER
    // -----------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', () => {
        const landingView = document.getElementById('view-landing');
        if (!landingView) return;

        isLandingActive = !landingView.classList.contains('hidden');

        initScrollAndReveals();
        initHeroMouseGlow();
        initHeroFireflies();
        initHeroThreeTurntable();
        initSoundscapeToggle();
        initFlipCards();
        initGlossaryTiles();
        initAdatQuiz();
        initRouletteSpinner();

        // Quick scroll buttons inside hero
        document.getElementById('hero-scroll-games')?.addEventListener('click', () => {
            document.getElementById('lp-playground')?.scrollIntoView({ behavior: 'smooth' });
        });
        document.getElementById('hero-scroll-cue')?.addEventListener('click', () => {
            document.querySelector('.significance-section')?.scrollIntoView({ behavior: 'smooth' });
        });

        // Subtle gold burst when clicking dock buttons
        document.querySelectorAll('.dock-btn').forEach(btn => {
            btn.addEventListener('click', (e) => spawnGoldSparks(e.clientX, e.clientY, 12));
        });

        // Watch class mutations on #view-landing so loops pause automatically off-page
        const obs = new MutationObserver(() => {
            const nowActive = !landingView.classList.contains('hidden');
            if (nowActive !== isLandingActive) {
                isLandingActive = nowActive;
                if (isLandingActive) {
                    resizeFireflies();
                    startFireflyLoop();
                    resizeHero3D();
                    startHero3DLoop();
                } else {
                    stopFireflyLoop();
                    stopHero3DLoop();
                }
            }
        });
        obs.observe(landingView, { attributes: true, attributeFilter: ['class'] });
    });

    // -----------------------------------------------------------------
    // 3. SCROLL PROGRESS BAR, REVEALS & COUNTERS
    // -----------------------------------------------------------------
    function initScrollAndReveals() {
        const bar = document.getElementById('landing-scroll-progress');
        window.addEventListener('scroll', () => {
            if (!isLandingActive || !bar) return;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
            bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        }, { passive: true });

        const reveals = document.querySelectorAll('#view-landing .lp-reveal');
        if (!('IntersectionObserver' in window)) {
            reveals.forEach(el => el.classList.add('is-visible'));
            return;
        }
        const revealObs = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    entry.target.querySelectorAll('[data-count-to]').forEach(animateCounter);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.16 });
        reveals.forEach(el => revealObs.observe(el));
    }

    function animateCounter(el) {
        if (el.dataset.counted) return;
        el.dataset.counted = '1';
        const target = parseInt(el.dataset.countTo, 10) || 0;
        const duration = 1100;
        const start = performance.now();
        function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target);
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // -----------------------------------------------------------------
    // 4. SPARK BURST EFFECT & HERO CURSOR GLOW
    // -----------------------------------------------------------------
    function spawnGoldSparks(x, y, count = 14) {
        const layer = document.getElementById('lp-spark-layer');
        if (!layer) return;
        for (let i = 0; i < count; i++) {
            const spark = document.createElement('span');
            spark.className = 'lp-spark';
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
            const dist = 36 + Math.random() * 68;
            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
            spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
            layer.appendChild(spark);
            setTimeout(() => spark.remove(), 780);
        }
    }

    function initHeroMouseGlow() {
        const hero = document.getElementById('lp-hero');
        const glow = document.getElementById('hero-mouse-glow');
        if (!hero || !glow) return;
        hero.addEventListener('pointermove', (e) => {
            const rect = hero.getBoundingClientRect();
            glow.style.left = `${e.clientX - rect.left}px`;
            glow.style.top = `${e.clientY - rect.top}px`;
        });
    }

    // -----------------------------------------------------------------
    // 5. HERO CONSTELLATION / GOLDEN FIREFLY CANVAS
    // -----------------------------------------------------------------
    let fCanvas, fCtx, fireflies = [], pointerPos = { x: -999, y: -999 };

    function initHeroFireflies() {
        fCanvas = document.getElementById('hero-canvas');
        if (!fCanvas) return;
        fCtx = fCanvas.getContext('2d');
        resizeFireflies();
        fireflies = Array.from({ length: 46 }, () => ({
            x: Math.random() * fCanvas.width,
            y: Math.random() * fCanvas.height,
            vx: (Math.random() - 0.5) * 0.55,
            vy: (Math.random() - 0.5) * 0.45 - 0.12,
            r: 1.2 + Math.random() * 2.2,
            a: 0.3 + Math.random() * 0.65
        }));

        const hero = document.getElementById('lp-hero');
        hero?.addEventListener('pointermove', (e) => {
            const rect = fCanvas.getBoundingClientRect();
            pointerPos.x = e.clientX - rect.left;
            pointerPos.y = e.clientY - rect.top;
        });
        hero?.addEventListener('pointerleave', () => { pointerPos.x = -999; pointerPos.y = -999; });
        window.addEventListener('resize', resizeFireflies);
        startFireflyLoop();
    }

    function resizeFireflies() {
        if (!fCanvas) return;
        const hero = document.getElementById('lp-hero');
        fCanvas.width = hero ? hero.clientWidth : window.innerWidth;
        fCanvas.height = hero ? hero.clientHeight : window.innerHeight;
    }

    function startFireflyLoop() {
        if (fireflyAnimId || !fCanvas || !isLandingActive) return;
        function draw() {
            if (!isLandingActive) { fireflyAnimId = null; return; }
            fireflyAnimId = requestAnimationFrame(draw);
            fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);

            for (let i = 0; i < fireflies.length; i++) {
                const p = fireflies[i];
                // Soft mouse repulsion for interactive feel
                const dxm = p.x - pointerPos.x;
                const dym = p.y - pointerPos.y;
                const dm = Math.hypot(dxm, dym);
                if (dm < 120 && dm > 1) {
                    p.x += (dxm / dm) * 0.9;
                    p.y += (dym / dm) * 0.9;
                }
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < -10) p.x = fCanvas.width + 10;
                if (p.x > fCanvas.width + 10) p.x = -10;
                if (p.y < -10) p.y = fCanvas.height + 10;
                if (p.y > fCanvas.height + 10) p.y = -10;

                fCtx.beginPath();
                fCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                fCtx.fillStyle = `rgba(245, 212, 138, ${p.a})`;
                fCtx.fill();

                for (let j = i + 1; j < fireflies.length; j++) {
                    const q = fireflies[j];
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 105) {
                        fCtx.beginPath();
                        fCtx.moveTo(p.x, p.y);
                        fCtx.lineTo(q.x, q.y);
                        fCtx.strokeStyle = `rgba(200, 157, 84, ${(1 - d / 105) * 0.22})`;
                        fCtx.lineWidth = 0.8;
                        fCtx.stroke();
                    }
                }
            }
        }
        draw();
    }

    function stopFireflyLoop() {
        if (fireflyAnimId) { cancelAnimationFrame(fireflyAnimId); fireflyAnimId = null; }
    }

    // -----------------------------------------------------------------
    // 6. MINI THREE.JS HERO TURNTABLE (Isolated from app.js globals!)
    // -----------------------------------------------------------------
    let heroScene, heroCamera, heroRenderer, heroPivot, heroSwingArm = null;
    let heroCurrentId = 1;
    let heroLoadToken = 0;
    let isDraggingHero = false, lastDragX = 0, spinVel = 0.006;

    function initHeroThreeTurntable() {
        const mount = document.getElementById('hero-3d-mount');
        if (!mount || typeof THREE === 'undefined') return;

        heroScene = new THREE.Scene();
        heroCamera = new THREE.PerspectiveCamera(40, (mount.clientWidth || 360) / (mount.clientHeight || 310), 0.1, 100);
        heroCamera.position.set(0, 1.0, 5.4);

        heroRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        heroRenderer.setSize(mount.clientWidth || 360, mount.clientHeight || 310);
        if (THREE.sRGBEncoding) heroRenderer.outputEncoding = THREE.sRGBEncoding;
        mount.appendChild(heroRenderer.domElement);

        heroScene.add(new THREE.HemisphereLight(0xfff1d6, 0x3b2c1e, 1.15));
        const keyLight = new THREE.DirectionalLight(0xffdfb0, 1.6);
        keyLight.position.set(4, 7, 5);
        heroScene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xc89d54, 1.0);
        rimLight.position.set(-5, 3, -4);
        heroScene.add(rimLight);

        heroPivot = new THREE.Group();
        heroScene.add(heroPivot);

        // Pointer-drag spin without hijacking vertical page scrolling
        mount.addEventListener('pointerdown', (e) => {
            isDraggingHero = true;
            lastDragX = e.clientX;
        });
        window.addEventListener('pointermove', (e) => {
            if (!isDraggingHero || !heroPivot) return;
            const dx = e.clientX - lastDragX;
            lastDragX = e.clientX;
            heroPivot.rotation.y += dx * 0.012;
            spinVel = dx * 0.0025;
        });
        window.addEventListener('pointerup', () => { isDraggingHero = false; });
        window.addEventListener('resize', resizeHero3D);

        // Tab Switching
        document.querySelectorAll('.hero-3d-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const id = parseInt(tab.dataset.heroId, 10);
                document.querySelectorAll('.hero-3d-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                loadHeroArtifact(id);
                spinVel = 0.065; // Fun spin burst on switch!
                spawnGoldSparks(e.clientX, e.clientY, 10);
            });
        });

        // "Full 3D ↗" button opens app.js Material Exhibit
        document.getElementById('hero-inspect-btn')?.addEventListener('click', () => {
            if (typeof previousView !== 'undefined') previousView = 'landing';
            if (typeof openMaterialView === 'function') openMaterialView(heroCurrentId);
        });

        loadHeroArtifact(1);
        startHero3DLoop();
    }

    function loadHeroArtifact(id) {
        const cfg = HERO_MODELS[id] || HERO_MODELS[1];
        heroCurrentId = cfg.id;
        const titleEl = document.getElementById('hero-3d-title');
        const subEl = document.getElementById('hero-3d-sub');
        if (titleEl) titleEl.textContent = cfg.title;
        if (subEl) subEl.textContent = cfg.sub;

        const token = ++heroLoadToken;
        clearHeroPivot();

        if (THREE.GLTFLoader && cfg.glb) {
            const loader = new THREE.GLTFLoader();
            loader.load(
                cfg.glb,
                (gltf) => {
                    if (token !== heroLoadToken) return;
                    clearHeroPivot();
                    const model = gltf.scene;
                    const box = new THREE.Box3().setFromObject(model);
                    const center = box.getCenter(new THREE.Vector3());
                    const size = box.getSize(new THREE.Vector3());
                    const scale = 2.65 / (Math.max(size.x, size.y, size.z) || 1);
                    model.scale.setScalar(scale);
                    model.position.sub(center.multiplyScalar(scale));
                    heroPivot.add(model);
                },
                undefined,
                () => {
                    if (token !== heroLoadToken) return;
                    mountHeroProcedural(cfg.type);
                }
            );
        } else {
            mountHeroProcedural(cfg.type);
        }
    }

    function clearHeroPivot() {
        if (!heroPivot) return;
        while (heroPivot.children.length > 0) heroPivot.remove(heroPivot.children[0]);
        heroSwingArm = null;
    }

    function mountHeroProcedural(type) {
        clearHeroPivot();
        const wood = new THREE.MeshStandardMaterial({ color: 0xb18f64, roughness: 0.6, metalness: 0.1 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x5c432b, roughness: 0.75 });
        const gold = new THREE.MeshStandardMaterial({ color: 0xd9af60, roughness: 0.35, metalness: 0.55 });
        const g = new THREE.Group();

        if (type === 'tibow') {
            const legGeo = new THREE.CylinderGeometry(0.055, 0.075, 2.8, 14);
            [[-0.85, 0.42, -0.18], [-0.85, -0.42, 0.18], [0.85, 0.42, -0.18], [0.85, -0.42, 0.18]].forEach(([x, z, rx]) => {
                const m = new THREE.Mesh(legGeo, wood);
                m.position.set(x, -0.1, z);
                m.rotation.x = rx;
                g.add(m);
            });
            const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 14), gold);
            bar.rotation.z = Math.PI / 2;
            bar.position.y = 1.2;
            g.add(bar);
            heroSwingArm = new THREE.Group();
            heroSwingArm.position.set(0, 1.2, 0);
            const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.65, 8), gold);
            rope.position.y = -0.82;
            const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 18), dark);
            seat.rotation.z = Math.PI / 2;
            seat.position.y = -1.65;
            heroSwingArm.add(rope, seat);
            g.add(heroSwingArm);
        } else if (type === 'terendak') {
            const cone = new THREE.Mesh(new THREE.ConeGeometry(1.48, 0.96, 40, 1, true), gold);
            cone.material.side = THREE.DoubleSide;
            cone.position.y = 0.25;
            const band = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.032, 12, 42), dark);
            band.rotation.x = Math.PI / 2;
            band.position.y = 0.08;
            const rim = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.048, 12, 48), dark);
            rim.rotation.x = Math.PI / 2;
            rim.position.y = -0.22;
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), dark);
            tip.position.y = 0.74;
            g.add(cone, band, rim, tip);
        } else if (type === 'jerunei') {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 2.7, 24), dark);
            [0.85, 0.15, -0.55].forEach(y => {
                const ring = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.055, 12, 28), gold);
                ring.rotation.x = Math.PI / 2;
                ring.position.y = y;
                g.add(ring);
            });
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.18, 24), gold);
            cap.position.y = 1.38;
            g.add(pole, cap);
        } else {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.65, 0.2, 24), dark);
            base.position.y = -1.0;
            const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.35, 18), wood);
            torso.position.y = -0.22;
            const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 2), gold);
            head.position.y = 0.75;
            const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 10, 32), gold);
            halo.position.y = 0.75;
            g.add(base, torso, head, halo);
        }
        heroPivot.add(g);
    }

    function resizeHero3D() {
        const mount = document.getElementById('hero-3d-mount');
        if (!mount || !heroRenderer || !heroCamera) return;
        const w = mount.clientWidth || 360;
        const h = mount.clientHeight || 310;
        heroCamera.aspect = w / h;
        heroCamera.updateProjectionMatrix();
        heroRenderer.setSize(w, h);
    }

    function startHero3DLoop() {
        if (heroAnimId || !heroRenderer || !isLandingActive) return;
        let t = 0;
        function animate() {
            if (!isLandingActive) { heroAnimId = null; return; }
            heroAnimId = requestAnimationFrame(animate);
            t += 0.025;
            if (!isDraggingHero && heroPivot) {
                heroPivot.rotation.y += spinVel;
                spinVel += (0.006 - spinVel) * 0.04;
            }
            if (heroSwingArm) heroSwingArm.rotation.x = Math.sin(t * 1.4) * 0.42;
            heroRenderer.render(heroScene, heroCamera);
        }
        animate();
    }

    function stopHero3DLoop() {
        if (heroAnimId) { cancelAnimationFrame(heroAnimId); heroAnimId = null; }
    }

    // -----------------------------------------------------------------
    // 7. WEB AUDIO SOUNDSCAPE (Zero External Audio Files!)
    // -----------------------------------------------------------------
    let audioCtx = null, masterGain = null, isSoundOn = false;

    function initSoundscapeToggle() {
        const btn = document.getElementById('soundscape-toggle');
        const label = document.getElementById('soundscape-label');
        if (!btn) return;

        btn.addEventListener('click', () => {
            if (!audioCtx) createRiverSynth();
            isSoundOn = !isSoundOn;
            btn.classList.toggle('is-playing', isSoundOn);
            btn.setAttribute('aria-pressed', String(isSoundOn));
            if (label) label.textContent = isSoundOn ? 'Sound: On' : 'Sound: Off';
            if (audioCtx.state === 'suspended') audioCtx.resume();
            masterGain.gain.setTargetAtTime(isSoundOn ? 0.22 : 0, audioCtx.currentTime, 0.25);
            if (isSoundOn) playChime(523.25);
        });
    }

    function createRiverSynth() {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioCtor();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioCtx.destination);

        // Filtered noise for soft Mukah river current
        const bufferSize = audioCtx.sampleRate * 2;
        const noiseBuf = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            data[i] = (last + 0.02 * white) / 1.02;
            last = data[i];
            data[i] *= 2.8;
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = noiseBuf;
        noise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 460;

        noise.connect(filter);
        filter.connect(masterGain);
        noise.start();
    }

    function playChime(freq = 440) {
        if (!isSoundOn || !audioCtx) return;
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        g.gain.setValueAtTime(0.001, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.65);
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.68);
    }

    // -----------------------------------------------------------------
    // 8. FLIPPING DESK CARDS & GLOSSARY TILES
    // -----------------------------------------------------------------
    function initFlipCards() {
        document.querySelectorAll('.desk-card-flip').forEach(card => {
            const toggle = (e) => {
                card.classList.toggle('is-flipped');
                playChime(587.33);
                if (e && e.clientX) spawnGoldSparks(e.clientX, e.clientY, 8);
            };
            card.addEventListener('click', toggle);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
            });
        });
    }

    function initGlossaryTiles() {
        document.querySelectorAll('.lp-lex-tile').forEach(tile => {
            tile.addEventListener('click', (e) => {
                tile.classList.toggle('is-open');
                playChime(tile.classList.contains('is-open') ? 659.25 : 392);
                spawnGoldSparks(e.clientX, e.clientY, 10);
            });
        });
    }

    // -----------------------------------------------------------------
    // 9. "TRIAL OF ADAT" MICRO-QUIZ
    // -----------------------------------------------------------------
    let qIdx = 0, qScore = 0, qAnswered = false;

    function initAdatQuiz() {
        document.getElementById('quiz-total').textContent = String(QUIZ_QUESTIONS.length);
        document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
            qIdx++;
            if (qIdx < QUIZ_QUESTIONS.length) {
                renderQuizQuestion();
            } else {
                showQuizComplete();
            }
        });
        document.getElementById('quiz-restart-btn')?.addEventListener('click', () => {
            qIdx = 0;
            qScore = 0;
            document.getElementById('quiz-score').textContent = '0';
            renderQuizQuestion();
        });
        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        qAnswered = false;
        const item = QUIZ_QUESTIONS[qIdx];
        document.getElementById('quiz-question').textContent = `Q${qIdx + 1}: ${item.q}`;
        document.getElementById('quiz-progress-fill').style.width = `${((qIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`;
        const fb = document.getElementById('quiz-feedback');
        fb.classList.add('hidden');
        document.getElementById('quiz-next-btn').classList.add('hidden');
        document.getElementById('quiz-restart-btn').classList.add('hidden');

        const optsWrap = document.getElementById('quiz-options');
        optsWrap.innerHTML = '';
        item.opts.forEach(opt => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'quiz-opt-btn';
            b.textContent = opt.text;
            b.addEventListener('click', (e) => {
                if (qAnswered) return;
                qAnswered = true;
                optsWrap.querySelectorAll('button').forEach(x => { x.disabled = true; });
                if (opt.ok) {
                    qScore++;
                    b.classList.add('is-correct');
                    document.getElementById('quiz-score').textContent = String(qScore);
                    playChime(783.99);
                    spawnGoldSparks(e.clientX, e.clientY, 18);
                } else {
                    b.classList.add('is-wrong');
                    playChime(220);
                }
                fb.textContent = item.explain;
                fb.classList.remove('hidden');
                document.getElementById('quiz-next-btn').classList.remove('hidden');
            });
            optsWrap.appendChild(b);
        });
    }

    function showQuizComplete() {
        document.getElementById('quiz-question').textContent =
            qScore === QUIZ_QUESTIONS.length
                ? `Perfect ${qScore}/${QUIZ_QUESTIONS.length}! You earned the title: Guardian of Adat.`
                : `Completed! You scored ${qScore}/${QUIZ_QUESTIONS.length}. Ready to inspect the exhibits?`;
        document.getElementById('quiz-options').innerHTML = '';
        document.getElementById('quiz-feedback').classList.add('hidden');
        document.getElementById('quiz-next-btn').classList.add('hidden');
        document.getElementById('quiz-restart-btn').classList.remove('hidden');
    }

    // -----------------------------------------------------------------
    // 10. ARCHIVE ROULETTE SPINNER
    // -----------------------------------------------------------------
    let lastRouletteItem = null, isSpinning = false;

    function initRouletteSpinner() {
        const spinBtn = document.getElementById('roulette-spin-btn');
        const openBtn = document.getElementById('roulette-open-btn');
        const vp = document.getElementById('roulette-viewport');
        if (!spinBtn || !vp) return;

        spinBtn.addEventListener('click', (e) => {
            if (isSpinning) return;
            isSpinning = true;
            openBtn.classList.add('hidden');
            vp.classList.add('is-spinning');

            let ticks = 0;
            const totalTicks = 14;
            const interval = setInterval(() => {
                const pick = ROULETTE_ITEMS[Math.floor(Math.random() * ROULETTE_ITEMS.length)];
                document.getElementById('roulette-cat').textContent = pick.cat;
                document.getElementById('roulette-title').textContent = pick.title;
                document.getElementById('roulette-desc').textContent = pick.desc;
                playChime(320 + ticks * 26);
                ticks++;

                if (ticks >= totalTicks) {
                    clearInterval(interval);
                    lastRouletteItem = pick;
                    isSpinning = false;
                    vp.classList.remove('is-spinning');
                    openBtn.classList.remove('hidden');
                    const rect = vp.getBoundingClientRect();
                    spawnGoldSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
                }
            }, 85);
        });

        openBtn?.addEventListener('click', () => {
            if (!lastRouletteItem) return;
            if (lastRouletteItem.id) {
                if (typeof previousView !== 'undefined') previousView = 'landing';
                if (typeof openMaterialView === 'function') openMaterialView(lastRouletteItem.id);
            } else if (typeof switchView === 'function') {
                // Route safely to Collections filtered by intent (avoids hardcoded deleted DB IDs)
                if (typeof activeIntent !== 'undefined') activeIntent = lastRouletteItem.intent;
                document.querySelectorAll('#collections-intent-pills .cat-pill').forEach(p => {
                    p.classList.toggle('active', p.getAttribute('data-intent') === lastRouletteItem.intent);
                });
                if (typeof loadCollectionsData === 'function') loadCollectionsData();
                switchView('collections');
            }
        });
    }
    
})();