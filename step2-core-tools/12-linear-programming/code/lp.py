"""Step 2, Lesson 12: linear programming by the corner point method.
Constraints are a·x + b·y <= c. The optimum of a linear objective over a
bounded feasible region is always at a corner."""
from fractions import Fraction as F
from itertools import combinations


def corners(cons):
    pts = set()
    for (a1, b1, c1), (a2, b2, c2) in combinations(cons, 2):
        det = a1 * b2 - a2 * b1
        if det == 0:
            continue  # parallel lines never meet
        x, y = F(c1 * b2 - c2 * b1, det), F(a1 * c2 - a2 * c1, det)
        if all(a * x + b * y <= c for a, b, c in cons):
            pts.add((x, y))
    return sorted(pts)


def solve(cons, z, goal=max):
    pts = corners(cons)
    table = [(p, z[0] * p[0] + z[1] * p[1]) for p in pts]
    return table, goal(table, key=lambda t: t[1])


def show(p): return f"({p[0]}, {p[1]})"


# A furniture maker: tables (x) and chairs (y).
# Wood: 2x + y <= 40 planks, labour: x + 2y <= 50 hours, x, y >= 0.
# Profit ₹300 per table and ₹200 per chair.
cons = [(2, 1, 40), (1, 2, 50), (-1, 0, 0), (0, -1, 0)]
table, best = solve(cons, (300, 200))
print("Furniture: maximise Z = 300x + 200y")
for p, z in table:
    print(f"  corner {show(p):12} Z = {z}")
print(f"  best: make {best[0][0]} tables and {best[0][1]} chairs for ₹{best[1]}")

# A diet: minimise cost 6x + 10y for x kg of food P and y kg of food Q,
# with vitamin 3x + 6y >= 18 and mineral 4x + 2y >= 12. (>= is written as <= by negating.)
diet = [(-3, -6, -18), (-4, -2, -12), (-1, 0, 0), (0, -1, 0), (1, 0, 100), (0, 1, 100)]
table, best = solve(diet, (6, 10), min)
print("\nDiet: minimise Z = 6x + 10y")
for p, z in table:
    if max(p) < 100:
        print(f"  corner {show(p):12} Z = {z}")
print(f"  cheapest: {best[0][0]} kg of P and {best[0][1]} kg of Q for ₹{best[1]}")
print(f"  (the region is unbounded, so also check that the half-plane 6x + 10y < {best[1]} misses the region: it does)")
