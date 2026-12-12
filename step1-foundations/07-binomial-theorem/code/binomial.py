# Lesson 7: Binomial theorem, in Python. Run: python3 binomial.py
from math import comb

# Pascal's triangle: each entry is the sum of the two above it
row = [1]
for n in range(8):
    print(" " * (16 - 2 * n) + "   ".join(map(str, row)))
    row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]

def expand(n, a="a", b="b"):
    """(a + b)^n written out using nCr a^(n−r) b^r."""
    sup = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")
    def power(v, k):
        return "" if k == 0 else v if k == 1 else v + str(k).translate(sup)
    terms = []
    for r in range(n + 1):
        c = comb(n, r)
        terms.append(("" if c == 1 else str(c)) + power(a, n - r) + power(b, r))
    return " + ".join(terms)

print("(a + b)⁵ =", expand(5))
print("(x + y)⁷ =", expand(7, "x", "y"))

# General term T(r+1) = nCr a^(n−r) b^r: the coefficient of x³ in (2x + 3)⁶
n, r = 6, 3          # x³ needs n − r = 3
print("coefficient of x³ in (2x + 3)⁶:", comb(n, r) * 2 ** (n - r) * 3 ** r)

# Quick mental maths: 99⁴ = (100 − 1)⁴
print("99⁴ =", sum(comb(4, r) * 100 ** (4 - r) * (-1) ** r for r in range(5)), "check:", 99 ** 4)

# Real world: probability of exactly k heads in 10 fair coin flips
for k in range(11):
    p = comb(10, k) / 2 ** 10
    print(f"{k:2} heads  {p:.4f}  " + "█" * round(p * 100))
