"""Step 2, Lesson 10: a small vector class written from scratch."""
import math


class Vec:
    def __init__(self, x, y, z=0.0):
        self.x, self.y, self.z = x, y, z

    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y, self.z + o.z)
    def __sub__(self, o): return Vec(self.x - o.x, self.y - o.y, self.z - o.z)
    def __mul__(self, k): return Vec(k * self.x, k * self.y, k * self.z)
    __rmul__ = __mul__

    def dot(self, o): return self.x * o.x + self.y * o.y + self.z * o.z

    def cross(self, o):
        return Vec(self.y * o.z - self.z * o.y, self.z * o.x - self.x * o.z, self.x * o.y - self.y * o.x)

    def norm(self): return math.sqrt(self.dot(self))
    def unit(self): return self * (1 / self.norm())

    def __repr__(self):
        out = ""
        for v, e in ((self.x, "i"), (self.y, "j"), (self.z, "k")):
            if abs(v) < 1e-12:
                continue
            coef = "" if abs(abs(v) - 1) < 1e-12 else f"{abs(v):g}"
            sign = ("−" if v < 0 else "") if not out else (" − " if v < 0 else " + ")
            out += sign + coef + e
        return out or "0"


a, b = Vec(1, 2, 3), Vec(3, -1, 2)
print("a =", a, " b =", b)
print("a + b =", a + b, "   2a − b =", 2 * a - b)
print("|a| =", round(a.norm(), 4), "  unit vector â =", a.unit())
print("direction cosines of a:", [round(c / a.norm(), 4) for c in (a.x, a.y, a.z)])
print("a · b =", a.dot(b))
ang = math.degrees(math.acos(a.dot(b) / (a.norm() * b.norm())))
print(f"angle between a and b = {ang:.2f}°")
print("projection of a on b =", round(a.dot(b) / b.norm(), 4))
c = a.cross(b)
print("a × b =", c, "  (check ⊥: c·a =", c.dot(a), ", c·b =", c.dot(b), ")")
print("area of parallelogram on a, b =", round(c.norm(), 4), "  triangle =", round(c.norm() / 2, 4))
print("b × a =", b.cross(a), " (opposite direction)")

# Section formula: the point dividing PQ in the ratio m : n
P, Q, m, n = Vec(2, 3, -1), Vec(8, -3, 5), 1, 2
R = (P * n + Q * m) * (1 / (m + n))
print(f"Point dividing PQ internally in {m}:{n} has position vector {R}")
print("Midpoint:", (P + Q) * 0.5)

# Collinearity: A, B, C are in a line when AB × AC = 0
A, B, C = Vec(1, 1, 1), Vec(2, 3, 4), Vec(4, 7, 10)
print("A, B, C collinear?", (B - A).cross(C - A).norm() == 0)
