// Step 2, Lesson 3: Matrices, in C++17.
// Run: g++ -std=c++17 matrices.cpp -o matrices && ./matrices
// A 2×2 matrix is a transformation of the plane. Composing transformations = multiplying matrices.
#include <array>
#include <cmath>
#include <cstdio>

using M2 = std::array<std::array<double, 2>, 2>;
using V2 = std::array<double, 2>;

M2 mul(const M2& a, const M2& b) {
    M2 c{};
    for (int i = 0; i < 2; ++i)
        for (int j = 0; j < 2; ++j)
            for (int k = 0; k < 2; ++k) c[i][j] += a[i][k] * b[k][j];
    return c;
}
V2 apply(const M2& m, V2 v) { return {m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]}; }

int main() {
    const double t = std::acos(-1.0) / 2;                   // 90°
    M2 rot{{{std::cos(t), -std::sin(t)}, {std::sin(t), std::cos(t)}}};
    M2 stretch{{{2, 0}, {0, 1}}};                            // double the x-coordinate
    V2 p{1, 1};
    V2 a = apply(mul(rot, stretch), p);                      // stretch first, then rotate
    V2 b = apply(mul(stretch, rot), p);                      // rotate first, then stretch
    std::printf("rotate∘stretch (1,1) -> (%.2f, %.2f)\n", a[0], a[1]);
    std::printf("stretch∘rotate (1,1) -> (%.2f, %.2f)\n", b[0], b[1]);
    std::printf("Order matters: matrix multiplication is not commutative.\n");
    M2 r4 = mul(mul(rot, rot), mul(rot, rot));               // four quarter turns
    auto z = [](double x) { return std::fabs(x) < 1e-9 ? 0.0 : x; };   // tidy −0
    std::printf("rot⁴ = [[%.0f, %.0f], [%.0f, %.0f]] = identity\n", z(r4[0][0]), z(r4[0][1]), z(r4[1][0]), z(r4[1][1]));
}
