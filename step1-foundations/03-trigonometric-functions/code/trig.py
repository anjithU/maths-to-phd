# Lesson 3: Trigonometric functions, in Python. Run: python3 trig.py
import math
from fractions import Fraction

# Degrees and radians: 180° = π radians
deg = 150
rad = math.radians(deg)
print(f"{deg}° = {rad:.4f} rad = {Fraction(deg, 180)}π")

# Arc length l = r·θ (θ in radians)
r = 10
print("Arc of a 60° slice, radius 10:", round(r * math.radians(60), 3))

# sin from scratch with its power series: x − x³/3! + x⁵/5! − ...
def my_sin(x, terms=10):
    return sum((-1) ** k * x ** (2 * k + 1) / math.factorial(2 * k + 1) for k in range(terms))
for d in (30, 45, 60, 90):
    print(f"sin {d}°: mine {my_sin(math.radians(d)):.6f}  math.sin {math.sin(math.radians(d)):.6f}")

# Identities hold for every angle: check sin²x + cos²x = 1 and sin(A+B)
for x in (0.3, 1.7, 4.0):
    assert abs(math.sin(x) ** 2 + math.cos(x) ** 2 - 1) < 1e-12
A, B = math.radians(45), math.radians(30)
print("sin 75° =", math.sin(A + B), "=", math.sin(A) * math.cos(B) + math.cos(A) * math.sin(B))

# Āryabhaṭa's table (499 CE): 24 differences of jyā (sine) on a circle of radius 3438
diffs = [225, 224, 222, 219, 215, 210, 205, 199, 191, 183, 174, 164,
         154, 143, 131, 119, 106, 93, 79, 65, 51, 37, 22, 7]
total = 0
for i, d in enumerate(diffs, 1):
    total += d
    if i % 4 == 0:
        angle = 3.75 * i
        print(f"{angle:5.2f}°  Āryabhaṭa {total/3438:.4f}   true {math.sin(math.radians(angle)):.4f}")

# Real world: height of a tree from 20 m away at a 35° angle of elevation
print("Tree height:", round(20 * math.tan(math.radians(35)), 2), "m")
