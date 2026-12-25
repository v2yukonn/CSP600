<?php
// api/recommend.php - Rule-Based Recommendation Engine
require_once 'db.php';

// Determine which action the frontend is requesting: 'intent' (homepage) or 'related' (viewing an item)
$action = isset($_GET['action']) ? $_GET['action'] : 'intent';

// =========================================================================
// MODE 1: EXPLICIT USER INTENT RULES (Rules R1 - R5)
// =========================================================================
if ($action === 'intent') {
    $intent = isset($_GET['intent']) ? $_GET['intent'] : 'all';
    $format = isset($_GET['format']) ? $_GET['format'] : 'all';

    // Fetch all archive materials from MySQL
    $sql = "SELECT * FROM archive_materials";
    $result = $conn->query($sql);

    $recommended = [];
    $other_materials = [];
    $active_rule_text = "";

    // Evaluate Explicit IF-THEN Intent Rules (R1 - R4)
    // Rules R1 - R4: Intent Matching & Priority Weighting
    if ($intent === 'festivals_community') {
        $active_rule_text = "Curating artifacts related to coastal festivals and communal heritage.";
    } elseif ($intent === 'craftsmanship_daily') {
        $active_rule_text = "Curating artifacts related to traditional craftsmanship and daily life.";
    } elseif ($intent === 'spiritual_healing') {
        $active_rule_text = "Curating artifacts related to animist beliefs and healing rituals.";
    } elseif ($intent === 'architecture_folklore') {
        $active_rule_text = "Curating artifacts related to historical architecture and oral epics.";
    } else {
        $active_rule_text = "Showing the complete archive (Interactive 3D Models prioritized).";
    }

    // Append Format Rule (R5) description if active
    if ($format !== 'all') {
        $active_rule_text .= " + Rule R5: IF preferred_format == '$format' THEN filter by $format assets.";
    }

    while ($row = $result->fetch_assoc()) {
        // Convert comma-separated tags string into a clean array
        $row['tag_list'] = array_map('trim', explode(',', $row['tags']));
        
        // Apply Rule R5 (Format Filtering)
        if ($format !== 'all' && $row['media_type'] !== $format) {
            continue; // Skip items that do not match the requested media format
        }

        // Apply Rules R1 - R4 (Intent Matching & Scoring)
        if ($intent === 'all' || $row['user_intent'] === $intent) {
            // Boost score if it is an interactive 3D Model so 3D items appear first
            $row['rule_score'] = ($row['media_type'] === '3D Model') ? 100 : 80;
            $row['match_reason'] = ($intent === 'all') 
                ? "Featured Archive Material" 
                : "Matches your selected intent (" . $row['category'] . ")";
            $recommended[] = $row;
        } else {
            // Secondary items that didn't directly match the primary intent
            $row['rule_score'] = 20;
            $row['match_reason'] = "Other Archive Material";
            $other_materials[] = $row;
        }
    }

    // Sort recommended items so highest rule_score (3D Models) appear first
    usort($recommended, function($a, $b) {
        return $b['rule_score'] <=> $a['rule_score'];
    });

    echo json_encode([
        'status' => 'success',
        'mode' => 'intent_recommendation',
        'rule_triggered' => $active_rule_text,
        'total_recommended' => count($recommended),
        'recommendations' => $recommended,
        'others' => $other_materials
    ], JSON_PRETTY_PRINT);
    exit;
}

// =========================================================================
// MODE 2: CONTENT-SIMILARITY & CROSS-MEDIA RULES (Rule R6)
// =========================================================================
if ($action === 'related') {
    $current_id = isset($_GET['id']) ? intval($_GET['id']) : 1;

    // 1. Fetch the currently viewed item
    $stmt = $conn->prepare("SELECT * FROM archive_materials WHERE id = ?");
    $stmt->bind_param("i", $current_id);
    $stmt->execute();
    $current_item = $stmt->get_result()->fetch_assoc();

    if (!$current_item) {
        echo json_encode(['status' => 'error', 'message' => 'Item not found']);
        exit;
    }

    $current_tags = array_map('trim', explode(',', $current_item['tags']));
    $current_item['tag_list'] = $current_tags;

    // 2. Fetch all other items to evaluate Rule R6 (Tag & Intent Intersection)
    $stmt_all = $conn->prepare("SELECT * FROM archive_materials WHERE id != ?");
    $stmt_all->bind_param("i", $current_id);
    $stmt_all->execute();
    $all_others = $stmt_all->get_result();

    $related_candidates = [];

    while ($candidate = $all_others->fetch_assoc()) {
        $candidate_tags = array_map('trim', explode(',', $candidate['tags']));
        $candidate['tag_list'] = $candidate_tags;

        // Find exact shared tags between the current item and candidate item
        $shared_tags = array_values(array_intersect($current_tags, $candidate_tags));
        $shared_count = count($shared_tags);

        // Rule R6 Scoring Logic:
        // +15 points per shared tag
        // +10 points if it shares the exact same User Intent category
        $score = ($shared_count * 15);
        if ($candidate['user_intent'] === $current_item['user_intent']) {
            $score += 10;
        }

        // Only recommend if at least 1 tag matches OR same intent
        if ($score > 0) {
            $candidate['rule_score'] = $score;
            $candidate['shared_tags'] = $shared_tags;
            $candidate['rule_explanation'] = count($shared_tags) > 0 
                ? "Rule R6: Shares " . count($shared_tags) . " cultural tag(s): #" . implode(', #', $shared_tags)
                : "Rule R6: Shares primary theme (" . $candidate['category'] . ")";
            $related_candidates[] = $candidate;
        }
    }

    // Sort candidates by highest rule_score first
    usort($related_candidates, function($a, $b) {
        return $b['rule_score'] <=> $a['rule_score'];
    });

    // Return the Top 4 related recommendations
    $top_related = array_slice($related_candidates, 0, 4);

    echo json_encode([
        'status' => 'success',
        'mode' => 'related_material_recommendation',
        'current_item' => $current_item,
        'rule_triggered' => "Rule R6: IF viewing '" . $current_item['title'] . "', THEN recommend materials with highest tag intersection.",
        'related_recommendations' => $top_related
    ], JSON_PRETTY_PRINT);
    exit;
}
?>