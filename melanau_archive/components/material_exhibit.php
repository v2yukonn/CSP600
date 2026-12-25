<div id="view-material" class="view-section hidden">
    <div class="material-top-bar">
        <a href="#" class="back-link" id="material-back-btn">&larr; Back</a>
        <span class="material-bar-title">Exhibit Archive</span>
    </div>
    
    <div class="material-card-wrapper">
        <div class="material-sheet">
            <span class="material-kicker" id="mat-kicker">CATEGORY / 3D MODEL</span>
            <h1 class="material-title" id="mat-title">Artifact Title</h1>
            <p class="material-subtitle" id="mat-subtitle">Short description</p>
            
            <div class="material-hero-box">
                <img id="mat-hero-img" src="" alt="Preview">
                <!-- The 3D Overlay & Target Button -->
                <div class="material-hero-overlay hidden" id="mat-3d-overlay">
                    <button class="btn-launch-3d" id="launch-3d-btn">&#9651; Launch 3D Viewer</button>
                    <span class="launch-subtext" id="mat-launch-subtext">INTERACTIVE THREE.JS / WEBGL ARTIFACT</span>
                </div>
            </div>
            
            <div class="material-body-text" id="mat-full-text">
                Full ethnographic content goes here...
            </div>
            
            <div class="material-tags-bar">
                <span class="tags-label">METADATA:</span>
                <div class="tags-list" id="mat-tags-list">
                    <!-- Tags injected via app.js -->
                </div>
            </div>
        </div>
        
        <div class="others-wrapper">
            <h3 class="others-heading">Curatorial Relationship: <span id="mat-r6-explanation" style="color:var(--gold-btn);font-size:1rem;"></span></h3>
            <div class="collections-grid" id="mat-related-grid">
                <!-- Related items injected via app.js -->
            </div>
        </div>
    </div>
</div>