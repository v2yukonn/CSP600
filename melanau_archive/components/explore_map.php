<div id="view-map" class="view-section hidden">
    <div class="map-header-bar">
        <div class="map-title-block">
            <h1>MELANAU <span>MAP DEMO</span></h1>
            <p>&#9678; CALIBRATE CURSOR TO EXPLORE. PRESS [E] TO REVEAL ARTIFACTS.</p>
        </div>
        <div class="map-progress-box">
            <div class="progress-labels">
                <span>CARTOGRAPHIC SURVEY</span>
                <strong id="game-counter">0 / 4</strong>
            </div>
            <div class="progress-track">
                <div class="progress-fill" id="landmark-bar" style="width: 0%;"></div>
            </div>
        </div>
    </div>

    <div class="antique-desk-wrapper">
        <div class="parchment-map-board" id="game-viewport">
            
            <div class="game-ui-layer">
                <button class="btn-reset-map" onclick="resetArchiveGame()">&#8635; Reset Survey</button>
            </div>

            <div id="interaction-prompt" class="hidden">
                Press <strong>[E]</strong> to Inspect
            </div>

            <div id="game-start-overlay" onclick="initArchiveGame()">
                <div class="start-box">
                    <h3>Initialize Demo</h3>
                    <p class="controls-hint"><strong>WASD</strong> to Move &bull; <strong>E</strong> to Inspect</p>
                    <span>Click to start spatial engine</span>
                </div>
            </div>

            <div id="player-cursor">
                <div class="cursor-core"></div>
                <div class="cursor-ring"></div>
                <div id="compass-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>
                </div>
            </div>

            <div id="massive-map">
                <!-- Detailed Topographical Cartography -->
                <svg class="ink-svg" viewBox="0 0 3000 3000" preserveAspectRatio="none">
                    <!-- Elevation Contour Lines -->
                    <path d="M -100 500 Q 600 300 1200 800 T 3200 600" fill="none" stroke="#baaa93" stroke-width="2" opacity="0.3"/>
                    <path d="M 0 650 Q 500 450 1100 950 T 3000 750" fill="none" stroke="#baaa93" stroke-width="2" opacity="0.2"/>
                    <!-- Major & Minor River Branches -->
                    <path d="M 0 1600 Q 800 1700 1200 1300 T 3000 1900" fill="none" stroke="#8b775e" stroke-width="45" stroke-linecap="round" opacity="0.15"/>
                    <path d="M 1200 1300 Q 1500 800 1800 -100" fill="none" stroke="#8b775e" stroke-width="25" stroke-linecap="round" opacity="0.15"/>
                    <!-- Dashed Trade Routes -->
                    <path d="M 300 2900 Q 800 1900 1500 1500 T 2900 800" fill="none" stroke="#7a634a" stroke-width="4" stroke-dasharray="12,18" opacity="0.5"/>
                    <path d="M 1500 1500 Q 2000 2200 2500 2900" fill="none" stroke="#7a634a" stroke-width="3" stroke-dasharray="6,12" opacity="0.4"/>
                </svg>

                <div id="node-container"></div>
                <canvas id="fog-canvas"></canvas>
            </div>
        </div>

        <div class="field-notes-sidebar">
            <div class="field-notes-header">
                <span class="fn-kicker" id="fn-rule">AWAITING DISCOVERY</span>
                <h2 id="fn-title">Unknown Artifact</h2>
            </div>
            <div class="fn-body">
                <p id="fn-desc">Navigate the map and press [E] near an obscured waypoint to recover archive data.</p>
            </div>
            <div class="fn-actions">
                <button class="btn-fn-launch quick-3d-btn hidden" id="fn-launch-btn" data-open-id="1">
                    &#10022; Launch 3D Artifact
                </button>
            </div>
        </div>
    </div>
</div>