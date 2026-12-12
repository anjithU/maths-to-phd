"""Step 2, Lesson 11: lines in space. Direction ratios, angles and the
shortest distance between two lines."""
import math


def sub(a, b): return [x - y for x, y in zip(a, b)]
def dot(a, b): return sum(x * y for x, y in zip(a, b))
def cross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
def norm(a): return math.sqrt(dot(a, a))


def direction_cosines(d):
    n = norm(d)
    return [round(x / n, 4) for x in d]


def angle(b1, b2):
    """Angle between two lines (acute), from their direction vectors."""
    return math.degrees(math.acos(abs(dot(b1, b2)) / (norm(b1) * norm(b2))))


def shortest_distance(a1, b1, a2, b2):
    """Lines r = a1 + λb1 and r = a2 + μb2."""
    c = cross(b1, b2)
    if norm(c) < 1e-12:  # parallel: distance from a point to a line
        return norm(cross(b1, sub(a2, a1))) / norm(b1)
    return abs(dot(sub(a2, a1), c)) / norm(c)


P, Q = [1, 2, 3], [4, -2, 15]
d = sub(Q, P)
print("Line through", P, "and", Q)
print("  direction ratios", d, " direction cosines", direction_cosines(d))
den = lambda v: str(v) if v >= 0 else f"(−{-v})"
print(f"  Cartesian form: (x − 1)/{den(d[0])} = (y − 2)/{den(d[1])} = (z − 3)/{den(d[2])}")
print("  point at λ = 0.5:", [p + 0.5 * x for p, x in zip(P, d)])

b1, b2 = [3, 5, 4], [1, 1, 2]
print(f"\nAngle between directions {b1} and {b2}: {angle(b1, b2):.2f}°")

# NCERT Example: shortest distance between skew lines
a1, b1 = [1, 1, 0], [2, -1, 1]
a2, b2 = [2, 1, -1], [3, -5, 2]
print(f"Skew lines: shortest distance = {shortest_distance(a1, b1, a2, b2):.6f}  (10/√59 = {10 / math.sqrt(59):.6f})")

# Parallel lines
a1, a2, b = [1, 2, -4], [3, 3, -5], [2, 3, 6]
print(f"Parallel lines: distance = {shortest_distance(a1, b, a2, b):.6f}  (√293/7 = {math.sqrt(293) / 7:.6f})")

# Brute force check: sample many points on each line
best = min(norm(sub([1 + 2 * s, 1 - s, s], [2 + 3 * t, 1 - 5 * t, -1 + 2 * t]))
           for s in [i / 100 for i in range(-300, 300)] for t in [j / 100 for j in range(-300, 300)])
print(f"Brute force over 360,000 point pairs: {best:.4f}")
