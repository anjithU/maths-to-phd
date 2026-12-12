# Lesson 14: Probability, in Python. Run: python3 probability.py
from fractions import Fraction as F
from itertools import product
from math import comb
import random

# Sample space of two dice: 36 equally likely outcomes
S = list(product(range(1, 7), repeat=2))
def P(event):
    return F(sum(1 for s in S if event(s)), len(S))

A = lambda s: s[0] + s[1] == 7          # sum is 7
B = lambda s: s[0] == s[1]              # doubles
C = lambda s: 6 in s                    # at least one six
print("P(sum 7) =", P(A), "| P(double) =", P(B), "| P(a six) =", P(C))
print("P(sum 7 and double) =", P(lambda s: A(s) and B(s)), "-> mutually exclusive")
# Addition rule: P(A ∪ C) = P(A) + P(C) − P(A ∩ C)
print("P(sum 7 or a six) =", P(lambda s: A(s) or C(s)), "=", P(A) + P(C) - P(lambda s: A(s) and C(s)))
print("P(no six) = 1 − P(a six) =", 1 - P(C))

# Drawing without replacement uses combinations: 2 red from a bag of 5 red, 4 blue
print("P(both red) =", F(comb(5, 2), comb(9, 2)))

# Simulation agrees with theory (the law of large numbers)
random.seed(1)
for n in [100, 10_000, 1_000_000]:
    hits = sum(random.randint(1, 6) + random.randint(1, 6) == 7 for _ in range(n))
    print(f"{n:>9} rolls: sum 7 happened {hits / n:.4f} of the time (theory {float(P(A)):.4f})")
