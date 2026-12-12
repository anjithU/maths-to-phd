"""Step 2, Lesson 6: applications of derivatives.
Rates of change, increasing/decreasing intervals, and maxima/minima."""
import math


def d(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


def d2(f, x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h)


def critical_points(f, lo, hi, n=4000):
    """Scan for places where f' changes sign, then refine by bisection."""
    pts, step = [], (hi - lo) / n
    for i in range(n):
        a, b = lo + i * step, lo + (i + 1) * step
        if d(f, a) * d(f, b) < 0:
            for _ in range(60):
                m = (a + b) / 2
                a, b = (m, b) if d(f, a) * d(f, m) > 0 else (a, m)
            pts.append((a + b) / 2)
    return pts


# 1. Rate of change: a balloon's radius grows at 0.5 cm/s. How fast is its volume growing?
r, drdt = 10, 0.5
print(f"Balloon: dV/dt = 4πr² dr/dt = {4 * math.pi * r * r * drdt:.1f} cm³/s when r = {r} cm")

# 2. Increasing and decreasing: f(x) = x³ − 6x² + 9x + 1
f = lambda x: x**3 - 6 * x**2 + 9 * x + 1
cps = critical_points(f, -1, 5)
print("\nf(x) = x³ − 6x² + 9x + 1, critical points:", [round(c, 6) for c in cps])
for c in cps:
    kind = "local max" if d2(f, c) < 0 else "local min"
    print(f"  x = {c:.3f}: f = {f(c):.3f}, f'' = {d2(f, c):.1f} -> {kind}")
edges = [-1] + cps + [5]
for a, b in zip(edges, edges[1:]):
    print(f"  on ({a:.0f}, {b:.0f}) f is {'increasing' if d(f, (a + b) / 2) > 0 else 'decreasing'}")

# 3. Closed interval: the absolute max/min is at a critical point or an end
cands = [-1, 5] + cps
print(f"  on [−1, 5]: absolute max {max(map(f, cands)):.0f}, absolute min {min(map(f, cands)):.0f}")

# 4. Optimisation: open box from an 18 cm square sheet, cutting squares of side x
V = lambda x: x * (18 - 2 * x) ** 2
best = critical_points(V, 0.01, 8.99)[0]
print(f"\nBox: cut x = {best:.4f} cm, volume = {V(best):.1f} cm³ (exact answer x = 3, V = 432)")

# 5. Cheapest can: volume 330 ml, minimise metal area A = 2πr² + 2V/r
Vol = 330
A = lambda r: 2 * math.pi * r * r + 2 * Vol / r
r = critical_points(A, 0.5, 20)[0]
print(f"Can: r = {r:.3f} cm, h = {Vol / (math.pi * r * r):.3f} cm, so h = 2r: height equals diameter")
