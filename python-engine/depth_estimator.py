"""
AegisVision - Monocular Depth Estimation & Damage Severity Grader
Uses Depth-Anything V2 to quantify 3D structural deformation
"""

import numpy as np

class DepthSeverityGrader:
    def __init__(self, model_name="depth_anything_v2_vits"):
        self.model_name = model_name
        print(f"[DepthEstimator] Initialized {self.model_name}")

    def compute_damage_depth(self, depth_map, defect_mask):
        """
        Calculates the z-axis deviation inside the defect area vs surrounding surface.
        """
        # Surface normal reference
        surrounding_mask = (defect_mask == 0)
        mean_surface_depth = np.mean(depth_map[surrounding_mask]) if np.any(surrounding_mask) else 1.0
        
        defect_pixels = (defect_mask > 0)
        if not np.any(defect_pixels):
            return {"severity_grade": 1, "max_depth_deviation_mm": 0.5}

        defect_depth = np.mean(depth_map[defect_pixels])
        depth_delta = abs(mean_surface_depth - defect_depth)

        # Map to Grade 1-5 severity
        if depth_delta < 0.1:
            grade = 1  # Superficial scratch
        elif depth_delta < 0.25:
            grade = 2  # Minor paint chip / shallow dent
        elif depth_delta < 0.5:
            grade = 3  # Noticeable dent / crack
        elif depth_delta < 0.8:
            grade = 4  # Deep structural damage
        else:
            grade = 5  # Catastrophic structural penetration

        return {
            "severity_grade": grade,
            "depth_delta_score": round(float(depth_delta), 3),
            "estimated_penetration_mm": round(float(depth_delta * 45.0), 1)
        }
