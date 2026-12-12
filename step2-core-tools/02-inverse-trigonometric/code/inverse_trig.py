# Step 2, Lesson 2: Inverse trigonometric functions, in Python. Run: python3 inverse_trig.py
import math

# Principal values, in degrees for readability
for name, f, xs in [("sin⁻¹", math.asin, [-1, -0.5, 0, 0.5, 1]),
                    ("cos⁻¹", math.acos, [-1, -0.5, 0, 0.5, 1]),
                    ("tan⁻¹", math.atan, [-math.sqrt(3), -1, 0, 1, math.sqrt(3)])]:
    print(name, [round(math.degrees(f(x))) for x in xs])

# sin⁻¹(sin x) = x only on the principal branch [−π/2, π/2]
x = 2 * math.pi / 3
print("sin⁻¹(sin 2π/3) =", math.asin(math.sin(x)), "= π/3, not 2π/3")

# Identity check: sin⁻¹x + cos⁻¹x = π/2 for all x in [−1, 1]
assert all(abs(math.asin(t) + math.acos(t) - math.pi / 2) < 1e-12 for t in [i / 10 for i in range(-10, 11)])

# atan only knows the slope; atan2(y, x) also knows the quadrant
for x, y in [(1, 1), (-1, 1), (-1, -1), (1, -1)]:
    print(f"point ({x:2}, {y:2}): atan(y/x) = {math.degrees(math.atan(y / x)):6.1f}°, atan2 = {math.degrees(math.atan2(y, x)):6.1f}°")

# Mādhava's series (Kerala, about 1400): π/4 = 1 − 1/3 + 1/5 − 1/7 + …  (tan⁻¹ 1)
s = sum((-1) ** k / (2 * k + 1) for k in range(100000))
print("Mādhava with 100,000 terms:", 4 * s)

# Real world: a wheelchair ramp may rise at most 1 in 12. What angle is that?
print("1:12 ramp angle =", round(math.degrees(math.atan(1 / 12)), 2), "°")
