# Lesson 4: Complex numbers and quadratic equations, in Python. Run: python3 complex.py
# Python has complex numbers built in. Engineers write i as j.
import cmath

z, w = 3 + 4j, 1 - 2j
print("z + w =", z + w, "| z·w =", z * w, "| z/w =", z / w)
print("conjugate of z:", z.conjugate(), "| |z| =", abs(z))
print("i² =", 1j ** 2, "| i^7 =", 1j ** 7)

# Polar form: z = r(cos θ + i sin θ)
r, theta = cmath.polar(z)
print(f"z = {r:.2f}(cos {theta:.4f} + i sin {theta:.4f})")
print("multiplying by i rotates 90°:", z * 1j)

def solve_quadratic(a, b, c):
    """Roots of ax² + bx + c = 0, real or complex."""
    d = b * b - 4 * a * c
    s = cmath.sqrt(d)
    return (-b + s) / (2 * a), (-b - s) / (2 * a), d

for a, b, c in [(1, -3, 2), (1, 2, 5), (1, -4, 4)]:
    r1, r2, d = solve_quadratic(a, b, c)
    kind = "two real" if d > 0 else "one repeated real" if d == 0 else "two complex"
    print(f"{a}x² {b:+}x {c:+} = 0 -> {r1:.3g}, {r2:.3g} ({kind} roots)")

# Real world: the Mandelbrot set, all c where z -> z² + c stays bounded
for y in range(12, -13, -2):
    row = ""
    for x in range(-40, 21):
        c, z = complex(x / 20, y / 10), 0
        for _ in range(30):
            z = z * z + c
            if abs(z) > 2:
                row += " "
                break
        else:
            row += "#"
    print(row)
