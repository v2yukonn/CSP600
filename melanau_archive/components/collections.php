<div id="view-collections" class="view-section hidden">
    <div class="collections-container">
        <div class="collections-header">
            <h1>Complete Archive Collection</h1>
        </div>

        <!-- Unified Search, Intent, and Format Toolbar -->
        <div class="collections-toolbar">
            <div class="search-box">
                <span class="search-icon">&#128269;</span>
                <input type="text" id="archive-search-input" placeholder="Search the archives by title, tag (#kaul, #spirits), or theme...">
            </div>

            <div class="category-pills" id="collections-intent-pills">
                <button class="cat-pill active" data-intent="all">All</button>
                <button class="cat-pill" data-intent="festivals_community">Festivals</button>
                <button class="cat-pill" data-intent="craftsmanship_daily">Daily Life</button>
                <button class="cat-pill" data-intent="spiritual_healing">Beliefs</button>
                <button class="cat-pill" data-intent="architecture_folklore">Homes &amp; Lore</button>
            </div>

            <!-- Format Toggles (optional shorter labels) -->
            <div class="format-mini-toggle" id="collections-format-btns">
                <button class="fmt-chip active" data-format="all">All</button>
                <button class="fmt-chip" data-format="3D Model">3D Models</button>
                <button class="fmt-chip" data-format="2D Text & Image">Articles</button>
            </div>
        </div>

        <!-- Main Collection Cards Grid -->
        <div class="collections-grid" id="collections-grid">
            <!-- Populated dynamically via api/recommend.php -->
        </div>

        <!-- Secondary Other Items Grid (When an intent rule is active) -->
        <div id="collections-others-wrapper" class="others-wrapper hidden">
            <h3 class="others-heading">Other Archive Materials (Outside Current Intent Rule)</h3>
            <div class="collections-grid" id="collections-others-grid"></div>
        </div>
    </div>
</div>
