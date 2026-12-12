// Lesson 10: Conic sections, in C++17.
// Run: g++ -std=c++17 conics.cpp -o conics && ./conics
// An ellipse has no simple perimeter formula. Compare a numerical integral with Ramanujan's 1914 approximation.
#include <cmath>
#include <cstdio>

double perimeter_numeric(double a, double b, int n = 1000000) {
    // add up tiny straight segments around the curve
    const double PI = std::acos(-1.0);
    double total = 0, px = a, py = 0;
    for (int i = 1; i <= n; ++i) {
        double t = 2 * PI * i / n, x = a * std::cos(t), y = b * std::sin(t);
        total += std::hypot(x - px, y - py);
        px = x; py = y;
    }
    return total;
}

double perimeter_ramanujan(double a, double b) {
    const double PI = std::acos(-1.0);
    double h = (a - b) * (a - b) / ((a + b) * (a + b));
    return PI * (a + b) * (1 + 3 * h / (10 + std::sqrt(4 - 3 * h)));
}

int main() {
    double shapes[][2] = {{5, 5}, {5, 3}, {10, 1}, {1.0, 0.9998}};
    for (auto& s : shapes)
        std::printf("a=%-6g b=%-7g numeric %.6f  Ramanujan %.6f\n", s[0], s[1],
                    perimeter_numeric(s[0], s[1]), perimeter_ramanujan(s[0], s[1]));
}
