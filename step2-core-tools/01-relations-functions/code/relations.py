# Step 2, Lesson 1: Relations and functions, in Python. Run: python3 relations.py
from itertools import product, permutations

A = {1, 2, 3, 4, 5, 6}

def props(R, A):
    reflexive = all((a, a) in R for a in A)
    symmetric = all((b, a) in R for a, b in R)
    transitive = all((a, d) in R for a, b in R for c, d in R if b == c)
    return reflexive, symmetric, transitive

# Congruence mod 3 is an equivalence relation
R = {(a, b) for a, b in product(A, A) if (a - b) % 3 == 0}
print("mod 3: reflexive, symmetric, transitive =", props(R, A))

def classes(R, A):
    out = []
    for a in sorted(A):
        cls = {b for b in A if (a, b) in R}
        if cls not in out:
            out.append(cls)
    return out
print("equivalence classes:", classes(R, A))

# "Less than" is transitive but neither reflexive nor symmetric
print("< :", props({(a, b) for a, b in product(A, A) if a < b}, A))

# Functions as dicts. One-one: no repeated outputs. Onto: every element of B is hit.
B = {"a", "b", "c"}
f = {1: "a", 2: "b", 3: "c"}
one_one = len(set(f.values())) == len(f)
onto = set(f.values()) == B
print("f one-one?", one_one, "onto?", onto)

# A bijection has an inverse: swap the pairs
f_inv = {v: k for k, v in f.items()}
print("f⁻¹ =", f_inv)

# Composition g∘f means "do f, then g"
g = {"a": "X", "b": "Y", "c": "X"}
print("g∘f =", {x: g[f[x]] for x in f})

# Counting check: functions from a 3-set to a 3-set: 3³ = 27; bijections: 3! = 6
funcs = list(product(sorted(B), repeat=3))
print(len(funcs), "functions,", sum(len(set(t)) == 3 for t in funcs), "bijections")
