"""Step 2, Lesson 8: areas bounded by curves."""
import math


def simpson(f, a, b, n=1000):
    h = (b - a) / n
    s = f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n))
    return s * h / 3


# Area under y = x² from 0 to 2, and between the curve and the y-axis
print("Under y = x² on [0, 2]:", round(simpson(lambda x: x * x, 0, 2), 6), "exact 8/3 =", round(8 / 3, 6))
print("Between y = x² and the y-axis, y from 0 to 4:", round(simpson(math.sqrt, 0, 4), 6), "exact 16/3 =", round(16 / 3, 6))

# Circle x² + y² = a²: four times the quarter under y = √(a² − x²)
a = 3
quarter = simpson(lambda x: math.sqrt(max(a * a - x * x, 0)), 0, a, 20000)
print(f"Circle radius {a}: 4 × quarter = {4 * quarter:.5f}, πa² = {math.pi * a * a:.5f}")

# Ellipse x²/a² + y²/b² = 1 has area πab
a, b = 5, 3
q = simpson(lambda x: b / a * math.sqrt(max(a * a - x * x, 0)), 0, a, 20000)
print(f"Ellipse a = {a}, b = {b}: {4 * q:.5f}, πab = {math.pi * a * b:.5f}")

# Area where the curve dips below the axis: area uses |f|, the integral does not
f = lambda x: x**3 - 4 * x
print("∫₋₂² (x³ − 4x) dx =", round(simpson(f, -2, 2), 6) + 0.0, " but the area is", round(simpson(lambda x: abs(f(x)), -2, 2, 4000), 4), "(exact 8)")

# Signed area to find a missing limit: where does ∫₀ᵏ x² dx = 9?
lo, hi = 0, 10
for _ in range(60):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if simpson(lambda x: x * x, 0, mid, 200) < 9 else (lo, mid)
print("∫₀ᵏ x² dx = 9 when k =", round(lo, 6))
