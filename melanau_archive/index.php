<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Echoes of a Culture | Melanau Cultural Heritage Archive</title>
    <!-- Google Fonts: Playfair Display (Serif) & Inter (Sans-serif) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <!-- Three.js ES6 Module Import Map -->
    <script type="importmap">
      {
        "imports": {
          "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
          "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
        }
      }
    </script>
</head>
<body>

    <?php include 'components/navbar.php'; ?>
    <?php include 'components/landing.php'; ?>
    <?php include 'components/explore_map.php'; ?>
    <?php include 'components/collections.php'; ?>
    <?php include 'components/material_exhibit.php'; ?>
    <?php include 'components/3d_canvas.php'; ?>

    <!-- Core Three.js -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <!-- GLTF Loader for .glb files -->
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
    <!-- OrbitControls for Camera Dragging -->
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
    <script src="js/game.js"></script>
    <script src="js/app.js"></script>
    <script src="js/landing.js?v=3"></script>

    <!-- Dynamic History Stack Tracker -->
    <script>
        // Initialize history with the landing page
        window.viewHistoryStack = ['view-landing'];

        // 1. Silently observe view changes to build a history stack
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    
                    // If a view just became visible (lost the 'hidden' class)
                    if (!target.classList.contains('hidden')) {
                        const viewId = target.id;
                        
                        // Prevent duplicating the current view in the stack
                        if (window.viewHistoryStack[window.viewHistoryStack.length - 1] !== viewId) {
                            window.viewHistoryStack.push(viewId);
                        }
                    }
                }
            });
        });

        // Attach the observer to all of your view sections
        document.querySelectorAll('.view-section').forEach(view => {
            observer.observe(view, { attributes: true });
        });

        // 2. The universal Back function
        window.goBack = function(e) {
            e.preventDefault();
            
            // Ensure there is actually a previous page to go back to
            if (window.viewHistoryStack.length > 1) {
                window.viewHistoryStack.pop(); // Discard the current view
                const previousViewId = window.viewHistoryStack[window.viewHistoryStack.length - 1]; // Look at the previous view
                
                // Hide all views globally
                document.querySelectorAll('.view-section').forEach(v => v.classList.add('hidden'));
                
                // Reveal the previous view
                const targetView = document.getElementById(previousViewId);
                if (targetView) {
                    targetView.classList.remove('hidden');
                }

                // RESTORE THE NAVBAR LOGIC
                const mainNav = document.getElementById('main-navbar');
                if (previousViewId === 'view-material' || previousViewId === 'view-canvas') {
                    mainNav.classList.add('hidden');
                } else {
                    mainNav.classList.remove('hidden');
                }
                
                // Scroll to the top for a clean transition
                window.scrollTo(0, 0);
            }
        };
    </script>
</body>
</html>
