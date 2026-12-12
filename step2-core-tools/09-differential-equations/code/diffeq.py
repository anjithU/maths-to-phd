"""Step 2, Lesson 9: differential equations, solved exactly and step by step."""
import math


def euler(f, x0, y0, x1, n):
    """Follow the slope field in n straight steps."""
    h, x, y = (x1 - x0) / n, x0, y0
    for _ in range(n):
        y += h * f(x, y)
        x += h
    return y


def rk4(f, x0, y0, x1, n):
    """Runge–Kutta: average four slopes per step. Far more accurate."""
    h, x, y = (x1 - x0) / n, x0, y0
    for _ in range(n):
        k1 = f(x, y)
        k2 = f(x + h / 2, y + h / 2 * k1)
        k3 = f(x + h / 2, y + h / 2 * k2)
        k4 = f(x + h, y + h * k3)
        y += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
        x += h
    return y


problems = [
    ("dy/dx = y, y(0) = 1 (separable)", lambda x, y: y, 0, 1, 1, lambda x: math.exp(x)),
    ("dy/dx = (x + y)/x, y(1) = 0 (homogeneous)", lambda x, y: (x + y) / x, 1, 0, 2, lambda x: x * math.log(x)),
    ("dy/dx + y = x, y(0) = 0 (linear, IF = eˣ)", lambda x, y: x - y, 0, 0, 2, lambda x: x - 1 + math.exp(-x)),
    ("dy/dx = −x/y, y(0) = 2 (a circle)", lambda x, y: -x / y, 0, 2, 1.5, lambda x: math.sqrt(4 - x * x)),
]
for name, f, x0, y0, x1, exact in problems:
    print(name)
    print(f"  exact y({x1}) = {exact(x1):.8f}")
    for n in (10, 100):
        print(f"  n = {n:3}: Euler {euler(f, x0, y0, x1, n):.8f}   RK4 {rk4(f, x0, y0, x1, n):.8f}")

# Radioactive decay: dN/dt = −λN. Carbon-14 has a half-life of 5730 years.
lam = math.log(2) / 5730
frac = 0.30
print(f"\nCarbon dating: a bone with {frac:.0%} of its carbon-14 left is {math.log(1 / frac) / lam:.0f} years old")
