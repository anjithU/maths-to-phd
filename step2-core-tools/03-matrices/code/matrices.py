# Step 2, Lesson 3: Matrices, in Python. Run: python3 matrices.py
# Matrices as lists of rows, with every operation written by hand.

def shape(A):
    return len(A), len(A[0])

def add(A, B):
    return [[a + b for a, b in zip(ra, rb)] for ra, rb in zip(A, B)]

def scale(k, A):
    return [[k * a for a in row] for row in A]

def mul(A, B):
    (m, n), (n2, p) = shape(A), shape(B)
    if n != n2:
        raise ValueError(f"can't multiply {m}×{n} by {n2}×{p}")
    # entry (i, j) = row i of A · column j of B
    return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(p)] for i in range(m)]

def T(A):
    return [list(col) for col in zip(*A)]

A = [[1, 2], [3, 4]]
B = [[0, 1], [1, 0]]
print("A + B =", add(A, B))
print("AB =", mul(A, B), "| BA =", mul(B, A), "-> AB ≠ BA")
print("(AB)ᵀ = BᵀAᵀ ?", T(mul(A, B)) == mul(T(B), T(A)))

# Every square matrix = symmetric part + skew-symmetric part
P = scale(0.5, add(A, T(A)))
Q = scale(0.5, add(A, scale(-1, T(A))))
print("symmetric", P, "+ skew", Q, "=", add(P, Q))

# A 2×3 times a 3×2 gives a 2×2
C = [[1, 0, 2], [-1, 3, 1]]
D = [[3, 1], [2, 1], [1, 0]]
print("CD =", mul(C, D))
try:
    mul(C, C)
except ValueError as e:
    print("CC:", e)

# Real world: a shop's sales (rows: days, cols: items) × prices (column) = revenue per day
sales = [[10, 4, 7], [12, 6, 3]]          # tea, coffee, cake
prices = [[20], [35], [60]]
print("revenue per day:", [r[0] for r in mul(sales, prices)])
