# Lesson 8: Sequences and series, in Python. Run: python3 sequences.py
from fractions import Fraction as F
from itertools import accumulate, islice

# Generators produce sequences lazily, one term at a time
def ap(a, d):
    while True:
        yield a
        a += d

def gp(a, r):
    while True:
        yield a
        a *= r

def fibonacci():
    x, y = 1, 1
    while True:
        yield x
        x, y = y, x + y

print("AP 3, 7, 11 …:", list(islice(ap(3, 4), 8)))
print("GP 5, 10, 20 …:", list(islice(gp(5, 2), 8)))
print("Fibonacci:", list(islice(fibonacci(), 12)))
print("partial sums of the GP:", list(accumulate(islice(gp(5, 2), 8))))

# Formulas vs brute force
a, r, n = 5, 2, 8
print("GP sum formula a(rⁿ − 1)/(r − 1) =", a * (r ** n - 1) // (r - 1))

# Infinite GP with |r| < 1: Archimedes' 1 + 1/4 + 1/16 + … = 4/3
s = F(0)
for k in range(12):
    s += F(1, 4) ** k
print("Archimedes after 12 terms:", float(s), "-> limit", F(1) / (1 - F(1, 4)))

# Āryabhaṭa's sums of squares and cubes
n = 10
assert sum(k * k for k in range(1, n + 1)) == n * (n + 1) * (2 * n + 1) // 6
assert sum(k ** 3 for k in range(1, n + 1)) == (n * (n + 1) // 2) ** 2
print("Σk² and Σk³ formulas check out for n = 10")

# AM ≥ GM
x, y = 4, 25
print(f"AM = {(x + y) / 2}, GM = {(x * y) ** 0.5}")

# Real world: ₹5,000 invested every month at 12% a year (1% a month) for 10 years
monthly, i, months = 5000, 0.01, 120
fv = monthly * ((1 + i) ** months - 1) / i       # a GP sum
print(f"You pay in ₹{monthly * months:,}; it grows to ₹{fv:,.0f}")
