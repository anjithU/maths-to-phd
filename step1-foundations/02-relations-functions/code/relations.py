# Lesson 2: Relations and functions, in Python. Run: python3 relations.py
import math
from itertools import product

A, B = [1, 2, 3], ["a", "b"]
AxB = list(product(A, B))                     # Cartesian product A × B
print("A × B =", AxB, "| n =", len(AxB))      # n(A×B) = n(A)·n(B)
print("Relations from A to B:", 2 ** len(AxB))  # every subset of A×B is a relation

# A relation is just a set of ordered pairs.
R = {(1, 1), (2, 4), (3, 9), (4, 16)}
domain = {x for x, _ in R}
rng = {y for _, y in R}
print("domain", sorted(domain), "range", sorted(rng))

def is_function(rel):
    """Each first element appears with exactly one second element."""
    firsts = [x for x, _ in rel]
    return len(firsts) == len(set(firsts))

print("R is a function:", is_function(R))
print("{(1,2),(1,3)} is a function:", is_function({(1, 2), (1, 3)}))

# Real-valued functions from the textbook
signum = lambda x: (x > 0) - (x < 0)
floor = math.floor                            # greatest integer function [x]
f = lambda x: x ** 2
g = lambda x: 2 * x + 1
print("[−2.3] =", floor(-2.3), "| signum(−5) =", signum(-5))
print("(f+g)(3) =", f(3) + g(3), "| (fg)(3) =", f(3) * g(3), "| (f/g)(3) =", f(3) / g(3))

# Real world: a taxi fare is a step function of distance.
def fare(km, base=50, per_km=15):
    return base + per_km * math.ceil(max(km - 2, 0))  # first 2 km included
for km in [1, 2.5, 4, 7.2]:
    print(f"{km:>4} km -> ₹{fare(km)}")
