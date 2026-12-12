"""Step 2, Lesson 7: integrals as sums of thin strips, checked against antiderivatives."""
import math


def riemann(f, a, b, n, where="mid"):
    h = (b - a) / n
    shift = {"left": 0, "mid": 0.5, "right": 1}[where]
    return h * sum(f(a + (i + shift) * h) for i in range(n))


def trapezium(f, a, b, n):
    h = (b - a) / n
    return h * (f(a) / 2 + sum(f(a + i * h) for i in range(1, n)) + f(b) / 2)


def simpson(f, a, b, n=100):
    """Parabolas through each pair of strips (n must be even)."""
    h = (b - a) / n
    s = f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n))
    return s * h / 3


# The fundamental theorem: ∫ₐᵇ f = F(b) − F(a) for any antiderivative F
cases = [
    ("x²", lambda x: x * x, lambda x: x**3 / 3, 0, 3),
    ("sin x", math.sin, lambda x: -math.cos(x), 0, math.pi),
    ("1/x", lambda x: 1 / x, math.log, 1, math.e),
    ("x·eˣ (by parts)", lambda x: x * math.exp(x), lambda x: (x - 1) * math.exp(x), 0, 1),
    ("1/(1 + x²)", lambda x: 1 / (1 + x * x), math.atan, 0, 1),
    ("1/((x+1)(x+2)) (partial fractions)", lambda x: 1 / ((x + 1) * (x + 2)), lambda x: math.log((x + 1) / (x + 2)), 0, 1),
    ("2x·cos(x²) (substitution)", lambda x: 2 * x * math.cos(x * x), lambda x: math.sin(x * x), 0, 1),
]
print(f"{'integrand':38}{'F(b) − F(a)':>14}{'midpoint n=100':>16}{'Simpson':>14}")
for name, f, F, a, b in cases:
    print(f"{name:38}{F(b) - F(a):14.8f}{riemann(f, a, b, 100):16.8f}{simpson(f, a, b):14.8f}")

print("\nHow fast do the rules close in on ∫₀¹ x² dx = 1/3?")
for n in [4, 16, 64, 256]:
    errs = [abs(riemann(lambda x: x * x, 0, 1, n, "left") - 1 / 3), abs(trapezium(lambda x: x * x, 0, 1, n) - 1 / 3),
            abs(simpson(lambda x: x**3, 0, 1, n) - 0.25)]
    print(f"  n = {n:3}: left error {errs[0]:.2e}, trapezium {errs[1]:.2e}, Simpson on x³ {errs[2]:.1e}")

print("\nProperties of definite integrals")
f = lambda x: x**3 - x
print("  odd function on [−2, 2]:", round(simpson(f, -2, 2), 10))
print("  ∫₀^(π/2) sin = ∫₀^(π/2) cos :", round(simpson(math.sin, 0, math.pi / 2), 8), round(simpson(math.cos, 0, math.pi / 2), 8))
print("  ∫₀^π x sin x dx = (π/2)∫₀^π sin x dx = π:", round(simpson(lambda x: x * math.sin(x), 0, math.pi), 8))
