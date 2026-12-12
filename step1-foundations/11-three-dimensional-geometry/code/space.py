# Lesson 11: Introduction to 3D geometry, in Python. Run: python3 space.py
import math

def octant(x, y, z):
    """Octants I to VIII in the textbook's order."""
    if 0 in (x, y, z):
        return "on a coordinate plane"
    table = {(1, 1, 1): "I", (-1, 1, 1): "II", (-1, -1, 1): "III", (1, -1, 1): "IV",
             (1, 1, -1): "V", (-1, 1, -1): "VI", (-1, -1, -1): "VII", (1, -1, -1): "VIII"}
    return table[(x > 0) - (x < 0), (y > 0) - (y < 0), (z > 0) - (z < 0)]

for p in [(2, 3, 4), (-1, 5, -2), (3, -3, -3), (0, 4, 1)]:
    print(p, "->", octant(*p))

P, Q = (1, -2, 3), (3, 4, 6)
print("PQ =", math.dist(P, Q))                    # √(Δx² + Δy² + Δz²)
print("distance of P from origin =", math.dist(P, (0, 0, 0)))
print("distance of P from the z-axis =", math.hypot(P[0], P[1]))

# Three points are collinear if one distance is the sum of the other two
A, B, C = (-2, 3, 5), (1, 2, 3), (7, 0, -1)
ab, bc, ac = math.dist(A, B), math.dist(B, C), math.dist(A, C)
print("collinear?", math.isclose(ab + bc, ac))

# Real world: colours are points in 3D. Which named colour is closest to a pixel?
named = {"red": (255, 0, 0), "orange": (255, 165, 0), "brown": (139, 69, 19),
         "gold": (255, 215, 0), "maroon": (128, 0, 0)}
pixel = (210, 120, 40)
best = min(named, key=lambda n: math.dist(named[n], pixel))
print(f"pixel {pixel} is closest to {best}")
