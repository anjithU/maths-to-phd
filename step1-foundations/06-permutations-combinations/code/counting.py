# Lesson 6: Permutations and combinations, in Python. Run: python3 counting.py
from itertools import permutations, combinations, product
from math import comb, factorial, perm

# Fundamental principle: 3 shirts and 4 trousers make 3 × 4 outfits
print("outfits:", len(list(product(range(3), range(4)))))

# Permutations: order matters. nPr = n! / (n − r)!
letters = "ABCD"
arr = ["".join(p) for p in permutations(letters, 2)]
print(f"4P2 = {perm(4, 2)}:", arr)

# Combinations: order doesn't matter. nCr = n! / (r!(n − r)!)
teams = ["".join(c) for c in combinations(letters, 2)]
print(f"4C2 = {comb(4, 2)}:", teams)

# Repeated letters: arrangements of BANANA = 6! / (3! 2!)
print("BANANA:", len(set(permutations("BANANA"))), "=", factorial(6) // (factorial(3) * factorial(2)))

# Sushruta's 63 tastes: choose 1 to 6 of the 6 tastes
tastes = ["sweet", "sour", "salty", "pungent", "bitter", "astringent"]
print("Sushruta's count:", sum(comb(6, r) for r in range(1, 7)))

# Real world: lottery odds and password strength
print(f"Pick 6 of 49: 1 in {comb(49, 6):,}")
for charset, size in [("digits", 10), ("lowercase", 26), ("mixed + digits + symbols", 94)]:
    n = size ** 8
    print(f"8-char {charset}: {n:,} passwords, {n / 1e10 / 3600:,.2f} hours at 10 billion guesses/s")
