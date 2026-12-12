# Lesson 12: Limits and derivatives, in Python. Run: python3 calculus.py
import math

# A limit by table: sin(x)/x as x -> 0
for h in [0.5, 0.1, 0.01, 0.001, 1e-6]:
    print(f"x = {h:<8} sin x / x = {math.sin(h) / h:.10f}")

# The derivative from first principles: (f(x + h) − f(x)) / h as h -> 0
f = lambda x: x ** 3
for h in [1, 0.1, 0.01, 0.0001]:
    print(f"h = {h:<7} slope of secant at x=2: {(f(2 + h) - f(2)) / h:.6f}")
print("exact: f'(x) = 3x², so f'(2) = 12")

# Central differences are far more accurate for the same h
def derivative(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)
print("d/dx sin x at π/3 ≈", derivative(math.sin, math.pi / 3), "exact cos(π/3) = 0.5")

# Power rule on a polynomial stored as coefficients [a0, a1, a2, ...]
def diff_poly(c):
    return [k * c[k] for k in range(1, len(c))]
def show(c):
    sup = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")
    out = ""
    for k, a in enumerate(c):
        if a == 0:
            continue
        var = "" if k == 0 else "x" if k == 1 else "x" + str(k).translate(sup)
        num = str(abs(a)) if abs(a) != 1 or k == 0 else ""
        out += ((" − " if out else "−") if a < 0 else " + " if out else "") + num + var
    return out.strip() or "0"
p = [5, -4, 0, 2]               # 5 − 4x + 2x³
print("p(x)  =", show(p))
print("p'(x) =", show(diff_poly(p)))

# Real world: a ball thrown up at 20 m/s. Height h(t) = 20t − 4.9t²; velocity is h'(t).
h = lambda t: 20 * t - 4.9 * t * t
for t in [0, 1, 2, 2.04, 3]:
    print(f"t = {t:4}: height {h(t):6.2f} m, velocity {derivative(h, t):6.2f} m/s")
