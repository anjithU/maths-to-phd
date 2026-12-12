"""Step 2, Lesson 5: continuity and differentiability, checked with numbers."""
import math


def limit_sides(f, a, h=1e-7):
    """Left and right limits by stepping a tiny bit to each side."""
    return f(a - h), f(a + h)


def is_continuous(f, a, tol=1e-4):
    left, right = limit_sides(f, a)
    try:
        value = f(a)
    except (ZeroDivisionError, ValueError):
        return False
    return abs(left - value) < tol and abs(right - value) < tol


def d(f, x, h=1e-5):
    """Central difference: the slope of a tiny chord centred on x."""
    return (f(x + h) - f(x - h)) / (2 * h)


def one_sided(f, a, h=1e-6):
    return (f(a) - f(a - h)) / h, (f(a + h) - f(a)) / h


print("Continuity")
step = lambda x: 1 if x >= 0 else 0
print("  |x| at 0     :", is_continuous(abs, 0))
print("  step at 0    :", is_continuous(step, 0))
print("  sin x / x, with value 1 at 0:", is_continuous(lambda x: math.sin(x) / x if x else 1.0, 0))

print("\nDifferentiable? compare the left and right slopes at 0")
for name, f in [("|x|", abs), ("x|x|", lambda x: x * abs(x)), ("x^(1/3)", lambda x: math.copysign(abs(x) ** (1 / 3), x))]:
    l, r = one_sided(f, 0)
    note = "  <- corner, not differentiable" if abs(l - r) > 1e-3 else "  <- huge: vertical tangent" if abs(l) > 100 else "  <- smooth"
    print(f"  {name:8}: left {l:12.4f}, right {r:12.4f}{note}")

print("\nRules versus numbers at x = 0.7")
x = 0.7
checks = [
    ("chain: sin(x²)", lambda t: math.sin(t * t), 2 * x * math.cos(x * x)),
    ("product: x·eˣ", lambda t: t * math.exp(t), (1 + x) * math.exp(x)),
    ("quotient: log x / x", lambda t: math.log(t) / t, (1 - math.log(x)) / x ** 2),
    ("inverse trig: sin⁻¹ x", math.asin, 1 / math.sqrt(1 - x * x)),
    ("logarithmic: xˣ", lambda t: t ** t, x ** x * (1 + math.log(x))),
]
for name, f, rule in checks:
    print(f"  {name:24} rule {rule:10.6f}  numeric {d(f, x):10.6f}")

print("\nImplicit: circle x² + y² = 25 at (3, 4) has dy/dx = −x/y =", -3 / 4)
print("Parametric: x = a cos t, y = a sin t gives dy/dx = −cot t; at t = π/4:", round(-1 / math.tan(math.pi / 4), 6))
print("Second derivative of eˣ sin x at 0.7:", round((math.exp(x + 1e-4) * math.sin(x + 1e-4) - 2 * math.exp(x) * math.sin(x) + math.exp(x - 1e-4) * math.sin(x - 1e-4)) / 1e-8, 4),
      "rule 2eˣ cos x =", round(2 * math.exp(x) * math.cos(x), 4))
