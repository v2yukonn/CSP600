<div id="view-landing" class="view-section">
    <!-- Thin Golden Scroll Progress Ribbon (auto-hides when leaving landing view) -->
    <div id="landing-scroll-progress" aria-hidden="true"></div>

    <!-- ================================================================
         SECTION 1A: FLASHY INTERACTIVE HERO STAGE
         (Firefly Constellation Canvas + Live Interactive 3D Artifact Turntable)
         ================================================================ -->
    <section class="hero-section" id="lp-hero">
        <div class="hero-overlay"></div>
        <canvas id="hero-canvas" aria-hidden="true"></canvas>
        <div id="hero-mouse-glow" aria-hidden="true"></div>

        <!-- Synthesized Web Audio Soundscape Toggle (No MP3 files required!) -->
        <button class="lp-audio-btn" id="soundscape-toggle" type="button" aria-pressed="false" title="Toggle Ambient River Soundscape">
            <span class="audio-bars" aria-hidden="true">
                <i></i><i></i><i></i>
            </span>
            <span id="soundscape-label">Sound: Off</span>
        </button>

        <div class="hero-split">
            <!-- Left: Editorial Hero Copy & Actions -->
            <div class="hero-content">
                <span class="hero-kicker">
                    <span class="kicker-dot"></span>
                    INTERACTIVE 2D / 3D DIGITAL ARCHIVE
                </span>
                <h1>Preserving the Heritage of<br>the <span class="gold-shimmer">Melanau</span></h1>
                <p>Safeguarding indigenous Sarawak history from digital extinction. Sail a fog-shrouded river map, spin WebGL artifacts, and test the customary laws of <em>Adat</em>—directly in your browser.</p>

                <div class="hero-cta-row">
                    <button class="btn-gold btn-glow" id="hero-begin-btn" type="button">
                        Begin Exploration <span aria-hidden="true">&rarr;</span>
                    </button>
                    <button class="btn-hero-ghost" id="hero-scroll-games" type="button">
                        Play &amp; Discover &darr;
                    </button>
                </div>

                <div class="hero-badges">
                    <span>&#9679; Zero VR Headset Needed</span>
                    <span>&#9679; 60-FPS Canvas Map</span>
                    <span>&#9679; Three.js WebGL Studio</span>
                </div>
            </div>

            <!-- Right: Live Interactive 3D Artifact Turntable -->
            <div class="hero-showcase-card lp-tilt-subtle">
                <div class="showcase-header">
                    <span class="showcase-live-dot"></span>
                    <span id="hero-3d-badge">LIVE WEBGL PREVIEW</span>
                    <span class="showcase-hint">DRAG TO SPIN</span>
                </div>

                <div class="hero-3d-stage" id="hero-3d-mount">
                    <div class="hero-pedestal-ring" aria-hidden="true"></div>
                </div>

                <div class="showcase-info">
                    <div>
                        <h3 id="hero-3d-title">The Tibow Swing</h3>
                        <p id="hero-3d-sub">Giant Pesta Kaul kinetic pendulum ritual</p>
                    </div>
                    <button class="showcase-inspect-btn" id="hero-inspect-btn" type="button">
                        Full 3D &#8599;
                    </button>
                </div>

                <div class="hero-3d-tabs" role="tablist" aria-label="Preview 3D Artifacts">
                    <button class="hero-3d-tab active" type="button" data-hero-id="1">Tibow</button>
                    <button class="hero-3d-tab" type="button" data-hero-id="2">Terendak</button>
                    <button class="hero-3d-tab" type="button" data-hero-id="3">Jerunei</button>
                    <button class="hero-3d-tab" type="button" data-hero-id="4">Belum</button>
                </div>
            </div>
        </div>

        <button class="scroll-hint-btn" id="hero-scroll-cue" type="button">
            SCROLL TO DISCOVER
            <span class="scroll-chevron">&#8964;</span>
        </button>
    </section>

    <!-- ================================================================
         INFINITE KINETIC TICKER MARQUEE (Pauses on Hover)
         ================================================================ -->
    <div class="lp-marquee" aria-label="Featured Melanau Heritage Topics">
        <div class="lp-marquee-track">
            <span>PESTA KAUL &bull; MUKAH</span><i class="mq-diamond">&#10022;</i>
            <span>TIBOW SWING &bull; KINETIC RITUAL</span><i class="mq-diamond">&#10022;</i>
            <span>JERUNEI &bull; ARISTOCRATIC POLE</span><i class="mq-diamond">&#10022;</i>
            <span>A-BAYOH &bull; SHAMANIC HEALING</span><i class="mq-diamond">&#10022;</i>
            <span>LIKOU A-MATAY &bull; LAND OF THE DEAD</span><i class="mq-diamond">&#10022;</i>
            <span>BALOU ADED &bull; SPIRIT GUARDIAN</span><i class="mq-diamond">&#10022;</i>
            <span>TERENDAK &bull; WOVEN HERITAGE</span><i class="mq-diamond">&#10022;</i>
            <span>TULAH &amp; BALIW &bull; ADAT LAW</span><i class="mq-diamond">&#10022;</i>
            <span>RUMAH TINGGI &bull; KAMPUNG SOK</span><i class="mq-diamond">&#10022;</i>
            <!-- Duplicate track for seamless loop -->
            <span>PESTA KAUL &bull; MUKAH</span><i class="mq-diamond">&#10022;</i>
            <span>TIBOW SWING &bull; KINETIC RITUAL</span><i class="mq-diamond">&#10022;</i>
            <span>JERUNEI &bull; ARISTOCRATIC POLE</span><i class="mq-diamond">&#10022;</i>
            <span>A-BAYOH &bull; SHAMANIC HEALING</span><i class="mq-diamond">&#10022;</i>
            <span>LIKOU A-MATAY &bull; LAND OF THE DEAD</span><i class="mq-diamond">&#10022;</i>
            <span>BALOU ADED &bull; SPIRIT GUARDIAN</span><i class="mq-diamond">&#10022;</i>
            <span>TERENDAK &bull; WOVEN HERITAGE</span><i class="mq-diamond">&#10022;</i>
            <span>TULAH &amp; BALIW &bull; ADAT LAW</span><i class="mq-diamond">&#10022;</i>
            <span>RUMAH TINGGI &bull; KAMPUNG SOK</span><i class="mq-diamond">&#10022;</i>
        </div>
    </div>

    <!-- ================================================================
         ANIMATED STATS COUNTER STRIP (Verified Chapter 1 DOSM 2022 Facts)
         ================================================================ -->
    <section class="lp-stats-strip">
        <div class="section-container lp-stats-grid">
            <div class="lp-stat-box lp-reveal">
                <div class="lp-stat-num"><span data-count-to="200">0</span>+</div>
                <div class="lp-stat-label">Distinct Ethnic Groups in Malaysia</div>
            </div>
            <div class="lp-stat-box lp-reveal">
                <div class="lp-stat-num"><span data-count-to="30">0</span>+</div>
                <div class="lp-stat-label">Officially Recognized in Sarawak</div>
            </div>
            <div class="lp-stat-box lp-reveal">
                <div class="lp-stat-num"><span data-count-to="5">0</span>th</div>
                <div class="lp-stat-label">Largest Ethnic Group in Sarawak</div>
            </div>
            <div class="lp-stat-box lp-reveal">
                <div class="lp-stat-num">~<span data-count-to="5">0</span>%</div>
                <div class="lp-stat-label">Share of Sarawak's Population (~0.4% MY)</div>
            </div>
        </div>
    </section>

    <!-- ================================================================
         SECTION 1B: CULTURAL SIGNIFICANCE + 3D FLIPPING ARCHIVAL DESK
         ================================================================ -->
    <section class="significance-section">
        <div class="section-container split-significance">
            <div class="sig-text-col lp-reveal">
                <span class="section-kicker">CULTURAL SIGNIFICANCE</span>
                <h2>Who are the Melanau?</h2>
                <p>Recognized as one of the earliest indigenous settlers of Sarawak, the Melanau people constitute the 5th largest ethnic group in the region. Historically concentrated along the central coastal plains and the Rajang river delta through Mukah, Dalat, Oya, and Matu.</p>
                <p>Their culture encompasses unique traditional attire, towering coastal architecture, communal festivals, and spiritual healing practices such as <em>A-Bayoh</em> governed by the customary laws of <em>Adat</em>.</p>
                <blockquote class="sig-quote">
                    "Preserving these traditional assets is crucial to maintain social identity, historical continuity, and a sense of belonging among the community."
                </blockquote>
                <div class="desk-tip-badge">&#10022; Click any card on the desk to flip &amp; read curator notes</div>
            </div>

            <div class="sig-archival-desk lp-reveal">
                <!-- Card 1: Flip Index Card -->
                <div class="desk-card-flip card-rotate-left" role="button" tabindex="0" aria-label="Flip card: 5th Largest Ethnic Group">
                    <div class="flip-inner">
                        <div class="flip-front text-card">
                            <span class="flip-corner">&#8635;</span>
                            <h3>5th</h3>
                            <p>Largest Ethnic Group in Sarawak.</p>
                        </div>
                        <div class="flip-back">
                            <span class="flip-back-kicker">CURATOR NOTE &bull; DEMOGRAPHICS</span>
                            <h4>Coastal Heartland</h4>
                            <p>From the Rajang delta through Mukah, Oya, Dalat, Matu, Bintulu, and Miri—Melanau communities shaped life around rivers and peat swamps.</p>
                        </div>
                    </div>
                </div>

                <!-- Card 2: Flip Polaroid Photo (Coastal) -->
                <div class="desk-card-flip card-rotate-right" role="button" tabindex="0" aria-label="Flip card: Mukah and Oya River Deltas">
                    <div class="flip-inner">
                        <div class="flip-front photo-card">
                            <span class="flip-corner dark">&#8635;</span>
                            <div class="photo-frame photo-fallback-river" style="background-image: url('assets/images/melanau_history.jpg');"></div>
                            <p class="photo-caption">The Mukah and Oya river deltas, historical heartland of Melanau coastal settlements.</p>
                        </div>
                        <div class="flip-back">
                            <span class="flip-back-kicker">ARCHIVAL CONTEXT</span>
                            <h4>Riverine Highways</h4>
                            <p>Traditional settlements lined riverbanks where tidal waterways connected trade, sago transport, and spiritual beliefs tied to river and sea spirits (<em>ipok</em>).</p>
                        </div>
                    </div>
                </div>

                <!-- Card 3: Flip Index Card (Sago) -->
                <div class="desk-card-flip card-rotate-right-slight" role="button" tabindex="0" aria-label="Flip card: Sago Staple">
                    <div class="flip-inner">
                        <div class="flip-front text-card">
                            <span class="flip-corner">&#8635;</span>
                            <h3>Sago</h3>
                            <p>Traditional dietary staple cultivated in coastal peat swamps.</p>
                        </div>
                        <div class="flip-back">
                            <span class="flip-back-kicker">LIVELIHOOD &amp; CRAFT</span>
                            <h4>Palm of Life</h4>
                            <p>Beyond food staples like <em>linut</em>, sago palms provide fronds and materials tied to daily coastal craftsmanship and festival offerings.</p>
                        </div>
                    </div>
                </div>

                <!-- Card 4: Flip Polaroid Photo (Pesta Kaul) -->
                <div class="desk-card-flip card-rotate-left-slight" role="button" tabindex="0" aria-label="Flip card: Pesta Kaul">
                    <div class="flip-inner">
                        <div class="flip-front photo-card">
                            <span class="flip-corner dark">&#8635;</span>
                            <div class="photo-frame photo-fallback-kaul" style="background-image: url('assets/images/melanau_history2.jpg');"></div>
                            <p class="photo-caption">The annual Pesta Kaul purification festival appeasing spirits of sea, land, and forest.</p>
                        </div>
                        <div class="flip-back">
                            <span class="flip-back-kicker">FESTIVAL &bull; MUKAH</span>
                            <h4>Pulek, Likou &amp; Piteang</h4>
                            <p>Marking the end of the monsoon season, Kaul brings the village together around the ornate <em>seraheng</em> pole and the soaring bamboo <em>Tibow</em> swing.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ================================================================
         FLASHY INTERACTIVE ZONE: MELANAU GLOSSARY DECODER TILES
         (Authentic Terms Only — Click to Spark & Reveal)
         ================================================================ -->
    <section class="lp-glossary-section">
        <div class="section-container">
            <div class="lp-center-head lp-reveal">
                <span class="section-kicker">TAP TO DECODE &bull; CULTURAL LEXICON</span>
                <h2>Six Words That Shape the Melanau World</h2>
                <p>Click any gilded tile to uncover customary law, ritual practice, and afterlife cosmology documented in our verified sources.</p>
            </div>

            <div class="lp-glossary-grid lp-reveal">
                <button class="lp-lex-tile" type="button" data-term="Tulah">
                    <span class="lex-front">
                        <span class="lex-tag">ADAT LAW</span>
                        <strong>Tulah</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>Tulah</strong>
                        <span>Serious disrespect—such as mocking animals or disrupting communal harmony—believed to invite immediate misfortune or disaster.</span>
                    </span>
                </button>

                <button class="lp-lex-tile" type="button" data-term="Baliw">
                    <span class="lex-front">
                        <span class="lex-tag">TABOO &amp; CURSE</span>
                        <strong>Baliw</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>Baliw</strong>
                        <span>A severe curse from celestial guardians triggered by broken taboos, turning offenders or entire villages into stone or animals in folklore.</span>
                    </span>
                </button>

                <button class="lp-lex-tile" type="button" data-term="A-Bayoh">
                    <span class="lex-front">
                        <span class="lex-tag">HEALING RITUAL</span>
                        <strong>A-Bayoh</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>A-Bayoh</strong>
                        <span>Traditional shamanic healing ritual performed with <em>gandang</em> drumming, chants, and carved <em>belum</em> spirit effigies to diagnose illness.</span>
                    </span>
                </button>

                <button class="lp-lex-tile" type="button" data-term="Likou A-Matay">
                    <span class="lex-front">
                        <span class="lex-tag">COSMOLOGY</span>
                        <strong>Likou A-Matay</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>Likou A-Matay</strong>
                        <span>The traditional Melanau afterlife realm—the Land of the Dead—where departing souls travel beyond the mortal river world.</span>
                    </span>
                </button>

                <button class="lp-lex-tile" type="button" data-term="Balou Aded">
                    <span class="lex-front">
                        <span class="lex-tag">AFTERLIFE GUARDIAN</span>
                        <strong>Balou Aded</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>Balou Aded</strong>
                        <span>Also spelled <em>Balew Aded</em>; the spirit guardian ("Widow Aded") who meets departing souls at the threshold of <em>Likou A-Matay</em>.</span>
                    </span>
                </button>

                <button class="lp-lex-tile" type="button" data-term="Pesta Kaul">
                    <span class="lex-front">
                        <span class="lex-tag">ANNUAL FESTIVAL</span>
                        <strong>Pesta Kaul</strong>
                        <span class="lex-cta">Tap to reveal &rarr;</span>
                    </span>
                    <span class="lex-back">
                        <strong>Pesta Kaul</strong>
                        <span>Coastal purification festival honoring river and sea spirits for safe passage and abundance, featuring the <em>seraheng</em> pole and <em>Tibow</em>.</span>
                    </span>
                </button>
            </div>
        </div>
    </section>

    <!-- ================================================================
         INTERACTIVE PLAYGROUND: "TRIAL OF ADAT" QUIZ + ARCHIVE ROULETTE
         ================================================================ -->
    <section class="lp-playground-section" id="lp-playground">
        <div class="section-container lp-playground-grid">
            <!-- Left: Trial of Adat Micro-Quiz -->
            <div class="lp-game-card lp-reveal">
                <div class="game-card-top">
                    <span class="game-pill">&#10022; MINI-GAME</span>
                    <span class="quiz-score-badge">Streak: <strong id="quiz-score">0</strong> / <span id="quiz-total">4</span></span>
                </div>
                <h3>Trial of <em>Adat</em></h3>
                <p class="game-card-sub">Can you navigate Melanau customary law and cosmology without angering the guardians?</p>

                <div class="quiz-progress-track">
                    <div class="quiz-progress-fill" id="quiz-progress-fill"></div>
                </div>

                <div id="quiz-stage">
                    <p class="quiz-scenario" id="quiz-question">Loading scenario...</p>
                    <div class="quiz-options" id="quiz-options"></div>
                    <div class="quiz-feedback hidden" id="quiz-feedback"></div>
                    <div class="quiz-footer">
                        <button class="btn-gold btn-sm hidden" id="quiz-next-btn" type="button">Next Scenario &rarr;</button>
                        <button class="btn-outline-light btn-sm hidden" id="quiz-restart-btn" type="button">&#8635; Play Again</button>
                    </div>
                </div>
            </div>

            <!-- Right: Random Archive Roulette Spinner -->
            <div class="lp-game-card lp-roulette-card lp-reveal">
                <div class="game-card-top">
                    <span class="game-pill gold">&#9733; ARCHIVE ROULETTE</span>
                    <span class="roulette-tag">SURPRISE DISCOVERY</span>
                </div>
                <h3>Spin the Spirit Compass</h3>
                <p class="game-card-sub">Don't know where to start? Let the compass pull a random 3D artifact, ritual, or cosmology record.</p>

                <div class="roulette-viewport" id="roulette-viewport">
                    <div class="roulette-ring" aria-hidden="true"></div>
                    <div class="roulette-result">
                        <span class="r-cat" id="roulette-cat">READY TO EXPLORE</span>
                        <div class="r-title" id="roulette-title">Press Spin</div>
                        <p class="r-desc" id="roulette-desc">Includes Tibow, Terendak, Jerunei, Belum, A-Bayoh, Likou A-Matay, Pesta Kaul &amp; Tall House.</p>
                    </div>
                </div>

                <div class="roulette-actions">
                    <button class="btn-gold btn-glow" id="roulette-spin-btn" type="button">
                        &#10022; Spin Artifact
                    </button>
                    <button class="btn-outline-light hidden" id="roulette-open-btn" type="button">
                        Open Record &rarr;
                    </button>
                </div>
            </div>
        </div>
    </section>


    <!-- ================================================================
         SECTION 1C: GUIDED CURATORIAL PATHWAYS (Rules R1 - R4)
         (Cleaned Folklore Copy — No Dayang Kiyew / Sirat Tadan / Illness)
         ================================================================ -->
    <section class="pathways-section">
        <div class="section-container">
            <div class="pathways-header lp-reveal">
                <div>
                    <span class="section-kicker">INTELLIGENT ARCHIVE CURATION</span>
                    <h2>Choose Your Exploration Pathway</h2>
                    <p>Select a cultural domain below to activate our <strong>Rule-Based Recommendation Engine</strong> and generate a tailored collection of 3D artifacts and verified records.</p>
                </div>
                <button class="btn-outline-dark" data-nav="collections" type="button">Explore Full Archive &rarr;</button>
            </div>

            <!-- 1. The Museum Accordion -->
            <div class="museum-accordion lp-reveal">
                <!-- Pathway 1: Rule R1 -->
                <div class="accordion-row pathway-card" data-launch-intent="festivals_community" tabindex="0">
                    <div class="row-bg" id="bg-tibow"></div>
                    <div class="row-overlay"></div>
                    <div class="row-visible">
                        <span class="row-rule">RULE R1 &bull; FESTIVALS</span>
                        <h3>Festivals</h3>
                        <span class="row-arrow">&darr;</span>
                    </div>
                    <div class="row-hidden">
                        <p>Explore the purification rituals of Pesta Kaul, the giant bamboo Tibow swing, Seraheng offering poles, and coastal culinary traditions.</p>
                        <span class="row-meta">Includes <strong>3D Tibow Swing</strong> + Kaul Records &rarr;</span>
                    </div>
                </div>

                <!-- Pathway 2: Rule R2 -->
                <div class="accordion-row pathway-card" data-launch-intent="craftsmanship_daily" tabindex="0">
                    <div class="row-bg" id="bg-terendak"></div>
                    <div class="row-overlay"></div>
                    <div class="row-visible">
                        <span class="row-rule">RULE R2 &bull; DAILY LIFE</span>
                        <h3>Daily Life</h3>
                        <span class="row-arrow">&darr;</span>
                    </div>
                    <div class="row-hidden">
                        <p>Discover indigenous sago palm weaving, the iconic conical Terendak sun hat, regal Baju Baban attire, and traditional Linut preparation.</p>
                        <span class="row-meta">Includes <strong>3D Terendak Hat</strong> + Craft Records &rarr;</span>
                    </div>
                </div>

                <!-- Pathway 3: Rule R3 -->
                <div class="accordion-row pathway-card" data-launch-intent="spiritual_healing" tabindex="0">
                    <div class="row-bg" id="bg-jerunei"></div>
                    <div class="row-overlay"></div>
                    <div class="row-visible">
                        <span class="row-rule">RULE R3 &bull; BELIEFS</span>
                        <h3>Beliefs</h3>
                        <span class="row-arrow">&darr;</span>
                    </div>
                    <div class="row-hidden">
                        <p>Examine aristocratic Jerunei burial totems, spirit-diagnosing Belum carvings, A-Bayoh shamanic healing rituals, and the afterlife cosmology of Likou A-Matay &amp; Balou Aded.</p>
                        <span class="row-meta">Includes <strong>3D Jerunei &amp; Belum</strong> + A-Bayoh &amp; Cosmology &rarr;</span>
                    </div>
                </div>

                <!-- Pathway 4: Rule R4 -->
                <div class="accordion-row pathway-card" data-launch-intent="architecture_folklore" tabindex="0">
                    <div class="row-bg" id="bg-tallhouse"></div>
                    <div class="row-overlay"></div>
                    <div class="row-visible">
                        <span class="row-rule">RULE R4 &bull; HOMES &amp; LORE</span>
                        <h3>Homes &amp; Lore</h3>
                        <span class="row-arrow">&darr;</span>
                    </div>
                    <div class="row-hidden">
                        <p>Uncover the fortified Melanau Tall House (Rumah Tinggi) in Kampung Sok alongside customary moral tales of Tulah, Baliw, and communal responsibility.</p>
                        <span class="row-meta">Includes <strong>Tall House</strong> + Adat Moral Tales &rarr;</span>
                    </div>
                </div>
            </div>

            <!-- 2. Upgraded macOS-Style Floating 3D Dock -->
            <div class="dock-wrapper lp-reveal">
                <div class="floating-3d-dock">
                    <span class="dock-badge">&#10022; WEBGL 3D DOCK</span>
                    <div class="dock-divider"></div>
                    <button class="dock-btn quick-3d-btn" data-open-id="1" type="button" data-tip="Kinetic Pendulum">
                        <span class="d-icon">&#8767;</span> Tibow Swing
                    </button>
                    <button class="dock-btn quick-3d-btn" data-open-id="2" type="button" data-tip="Woven Heritage">
                        <span class="d-icon">&#9651;</span> Terendak Hat
                    </button>
                    <button class="dock-btn quick-3d-btn" data-open-id="3" type="button" data-tip="Y-Axis Raycast">
                        <span class="d-icon">&#9962;</span> Jerunei Pole
                    </button>
                    <button class="dock-btn quick-3d-btn" data-open-id="4" type="button" data-tip="A-Bayoh Effigy">
                        <span class="d-icon">&#10022;</span> Belum Carving
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Spark Container for Click Burst Effects -->
    <div id="lp-spark-layer" aria-hidden="true"></div>
</div>