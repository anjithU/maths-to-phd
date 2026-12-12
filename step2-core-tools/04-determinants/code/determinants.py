"""Step 2, Lesson 4: Determinants, written by hand with exact fractions."""
from fractions import Fraction as F


def minor(A, i, j):
    """Delete row i and column j."""
    return [row[:j] + row[j + 1:] for k, row in enumerate(A) if k != i]


def det(A):
    """Expand along the first row (works for any square size)."""
    if len(A) == 1:
        return A[0][0]
    return sum((-1) ** j * A[0][j] * det(minor(A, 0, j)) for j in range(len(A)))


def cofactor(A, i, j):
    return (-1) ** (i + j) * det(minor(A, i, j))


def adj(A):
    """Adjoint: transpose of the matrix of cofactors."""
    n = len(A)
    return [[cofactor(A, j, i) for j in range(n)] for i in range(n)]


def inverse(A):
    d = det(A)
    if d == 0:
        raise ValueError("singular matrix: |A| = 0, no inverse")
    return [[F(x, d) for x in row] for row in adj(A)]


def mul(A, B):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]


def solve(A, b):
    """X = A⁻¹ B for a system AX = B."""
    return [row[0] for row in mul(inverse(A), [[x] for x in b])]


def area(p, q, r):
    """Area of a triangle from the 3 × 3 determinant with a column of 1s."""
    return abs(F(det([[p[0], p[1], 1], [q[0], q[1], 1], [r[0], r[1], 1]]), 2))


def show(M):
    return "[" + ", ".join("[" + ", ".join(str(x) for x in r) + "]" for r in M) + "]"


if __name__ == "__main__":
    A = [[1, -1, 2], [0, 2, -3], [3, -2, 4]]
    print("A        =", show(A))
    print("|A|      =", det(A))
    print("adj A    =", show(adj(A)))
    print("A⁻¹      =", show(inverse(A)))
    print("A·A⁻¹    =", show(mul(A, inverse(A))), "(the identity)")

    # Property checks on the textbook's list
    B = [[2, 1, 0], [1, 3, -1], [0, 4, 5]]
    At = [list(c) for c in zip(*A)]
    print("|Aᵀ| = |A|        :", det(At) == det(A))
    print("|AB| = |A||B|     :", det(mul(A, B)) == det(A) * det(B))
    print("swap rows flips   :", det([A[1], A[0], A[2]]) == -det(A))
    print("equal rows give 0 :", det([A[0], A[0], A[2]]) == 0)
    print("A adj A = |A| I   :", mul(A, adj(A)) == [[det(A) * (i == j) for j in range(3)] for i in range(3)])

    # NCERT style system: x - y + 2z = 7, 3x + 4y - 5z = -5, 2x - y + 3z = 12
    S = [[1, -1, 2], [3, 4, -5], [2, -1, 3]]
    print("solve  ->", [str(v) for v in solve(S, [7, -5, 12])])

    print("area of (3,8), (-4,2), (5,1) =", area((3, 8), (-4, 2), (5, 1)))
    print("collinear (1,2), (3,6), (5,10)?", area((1, 2), (3, 6), (5, 10)) == 0)
