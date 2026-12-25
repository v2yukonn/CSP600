<div id="view-canvas" class="view-section hidden">
    <!-- Top Navigation Bar -->
    <div class="canvas-topbar">
        <button id="exit-canvas-btn" class="btn-exit-viewer">&larr; Exit Viewer</button>
        <span class="canvas-center-title" id="canvas-header-title">3D Viewer</span>
        <span class="physics-status-pill" id="canvas-status-pill">&#9679; 3D WEBGL VIEWER ACTIVE</span>
    </div>

    <!-- The DOM element Three.js will attach the canvas to -->
    <div id="webgl-mount"></div>

    <!-- Telemetry Panel (Required by app.js to prevent JS null errors) -->
    <div class="telemetry-panel" id="raycast-inspector">
        <span class="telemetry-title">ARTIFACT INSPECTOR</span>
        <div id="inspector-content" style="margin-top: 10px; line-height: 1.5;">
            <span style="color: #9ab0c2; font-style: italic;">Hover and click on the 3D mesh to extract spatial data...</span>
        </div>
    </div>

    <!--
    <div class="telemetry-panel">
        <span class="telemetry-title">SIMULATION TELEMETRY</span>
        <div class="telemetry-row">Asset: <span id="tel-asset-status">Loading...</span></div>
        <div class="telemetry-row">Polar Angle: <span id="tel-angle">0.0&deg;</span></div>
        <div class="telemetry-row">Angular Vel: <span id="tel-velocity">0.000 rad/s</span></div>
    </div>
    -->

    <!-- Hidden by default, only shown if the Tibow Swing is loaded -->
    <div class="canvas-bottom-controls hidden" id="tibow-physics-controls">
        <button id="btn-push-swing" class="btn-physics-push">Apply Force (Push)</button>
        <button id="btn-dampen-swing" class="btn-physics-dampen">Dampen (Stop)</button>
    </div>
</div>