# Lesson 9: Straight lines, in Python. Run: python3 lines.py
from fractions import Fraction as F
import math

def line_through(p, q):
    """Return (A, B, C) for Ax + By + C = 0 through points p and q."""
    (x1, y1), (x2, y2) = p, q
    A, B = y2 - y1, x1 - x2
    C = -(A * x1 + B * y1)
    g = math.gcd(math.gcd(A, B), C) or 1
    if A < 0 or (A == 0 and B < 0):
        g = -g
    return A // g, B // g, C // g

P, Q = (1, 2), (5, 5)
A, B, C = line_through(P, Q)
print(f"line through {P} and {Q}: {A}x {B:+}y {C:+} = 0")
print("slope m =", F(-A, B), "| angle with x-axis:", round(math.degrees(math.atan(-A / B)), 2), "°")
print("distance PQ =", math.dist(P, Q), "| midpoint =", ((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2))

def point_line_distance(x0, y0, A, B, C):
    return abs(A * x0 + B * y0 + C) / math.hypot(A, B)
print("distance from (4, −3) to that line:", point_line_distance(4, -3, A, B, C))

def angle_between(m1, m2):
    return math.degrees(math.atan(abs((m1 - m2) / (1 + m1 * m2))))
print("angle between slopes 2 and −1/3:", round(angle_between(2, -1 / 3), 2), "°")

def collinear(p, q, r):
    return (q[0] - p[0]) * (r[1] - p[1]) == (q[1] - p[1]) * (r[0] - p[0])
print("(1,1), (2,3), (4,7) collinear?", collinear((1, 1), (2, 3), (4, 7)))

# Real world: least-squares line of best fit (hours studied -> marks)
hours = [1, 2, 3, 4, 5, 6, 7, 8]
marks = [35, 42, 50, 55, 63, 68, 72, 83]
n = len(hours)
mx, my = sum(hours) / n, sum(marks) / n
m = sum((x - mx) * (y - my) for x, y in zip(hours, marks)) / sum((x - mx) ** 2 for x in hours)
c = my - m * mx
print(f"best fit: marks ≈ {m:.2f} × hours + {c:.2f}; 9 hours predicts {m * 9 + c:.0f}")
