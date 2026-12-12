# Lesson 10: Conic sections, in Python. Run: python3 conics.py
import math

def classify(A, B, C, D=0, E=0, F=0):
    """Ax² + Bxy + Cy² + Dx + Ey + F = 0: the discriminant B² − 4AC decides the type."""
    disc = B * B - 4 * A * C
    if disc < 0:
        return "circle" if A == C and B == 0 else "ellipse"
    return "parabola" if disc == 0 else "hyperbola"

for coeffs in [(1, 0, 1, -4, 6, -3), (4, 0, 9), (0, 0, 1, -8), (1, 0, -1, 0, 0, -1)]:
    print(coeffs, "->", classify(*coeffs))

# Circle x² + y² + Dx + Ey + F = 0: complete the square
D, E, F = -4, 6, -3
h, k = -D / 2, -E / 2
print(f"centre ({h}, {k}), radius {math.sqrt(h*h + k*k - F)}")

# Ellipse x²/a² + y²/b² = 1 with a > b
a, b = 5, 3
c = math.sqrt(a * a - b * b)
print(f"ellipse a={a}, b={b}: foci (±{c}, 0), e = {c/a}, latus rectum {2*b*b/a}")

# Check the focal property: PF₁ + PF₂ = 2a for points all round the ellipse
for t in (0.3, 1.2, 2.5, 4.0):
    x, y = a * math.cos(t), b * math.sin(t)
    s = math.dist((x, y), (c, 0)) + math.dist((x, y), (-c, 0))
    print(f"  P({x:6.2f}, {y:6.2f}): PF₁ + PF₂ = {s:.6f}")

# Hyperbola x²/a² − y²/b² = 1: c² = a² + b²
a, b = 3, 4
print(f"hyperbola a={a}, b={b}: c = {math.hypot(a, b)}, e = {math.hypot(a, b)/a:.4f}, asymptotes y = ±{b/a:.3f}x")

# Real world: Earth's orbit, a = 1 AU, e = 0.0167
a, e = 1.0, 0.0167
print(f"Earth: closest {a*(1-e):.4f} AU (January), farthest {a*(1+e):.4f} AU (July)")
