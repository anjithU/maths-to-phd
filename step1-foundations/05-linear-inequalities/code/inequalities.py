# Lesson 5: Linear inequalities, in Python. Run: python3 inequalities.py
from fractions import Fraction as F

def solve(a, b, op, c):
    """Solve a·x + b (op) c, where op is one of < <= > >=. Returns a string like 'x < 4'."""
    if a == 0:
        holds = eval(f"{b} {op} {c}")
        return "every real x" if holds else "no solution"
    bound = F(c - b, a)
    flip = {"<": ">", "<=": ">=", ">": "<", ">=": "<="}
    if a < 0:                    # dividing by a negative number flips the sign
        op = flip[op]
    return f"x {op} {bound}"

print(solve(3, -5, "<", 7))      # 3x − 5 < 7   ->  x < 4
print(solve(-2, 4, "<=", 10))    # −2x + 4 ≤ 10 ->  x ≥ −3  (flipped!)
print(solve(0, 2, ">", 1))       # 2 > 1 is always true

# Interval notation
def interval(op, k):
    return {"<": f"(−∞, {k})", "<=": f"(−∞, {k}]", ">": f"({k}, ∞)", ">=": f"[{k}, ∞)"}[op]
print("x ≥ −3 is", interval(">=", -3))

# Integer solutions of a compound inequality: −3 ≤ 2x + 1 < 9
print("integers:", [x for x in range(-100, 100) if -3 <= 2 * x + 1 < 9])

# Real world: you need an average of at least 60 over three tests.
scores = [70, 48]
need = 60 * 3 - sum(scores)
print(f"Scores {scores}: you need at least {need} in the third test")

# Real world, two variables: pens at ₹12, notebooks at ₹40, budget ₹200.
options = [(p, n) for p in range(0, 17) for n in range(0, 6) if 12 * p + 40 * n <= 200]
print(len(options), "affordable combinations, e.g.", options[-3:])
