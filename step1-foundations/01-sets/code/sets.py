# Lesson 1: Sets, in Python
# Python has sets built in: {1, 2, 3}. Run: python3 sets.py

U = set(range(1, 13))            # universal set {1, ..., 12}
A = {x for x in U if x % 2 == 0} # set-builder: even numbers
B = {x for x in U if x % 3 == 0} # multiples of 3

print("A ∪ B =", sorted(A | B))  # union
print("A ∩ B =", sorted(A & B))  # intersection
print("A − B =", sorted(A - B))  # difference
print("A′    =", sorted(U - A))  # complement

# De Morgan's law: (A ∪ B)′ = A′ ∩ B′
assert U - (A | B) == (U - A) & (U - B)

# Counting: n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
assert len(A | B) == len(A) + len(B) - len(A & B)

# Power set: every subset. A set with n elements has 2**n subsets.
def power_set(s):
    items = sorted(s)
    return [{items[i] for i in range(len(items)) if mask >> i & 1}
            for mask in range(2 ** len(items))]

P = power_set({"a", "b", "c"})
print(len(P), "subsets of {a, b, c}:", [sorted(p) for p in P])

# Real world: which customers bought both coffee and cake?
coffee = {"Asha", "Ben", "Chen", "Dina"}
cake = {"Ben", "Dina", "Eli"}
print("Both:", sorted(coffee & cake), "| Only coffee:", sorted(coffee - cake))
