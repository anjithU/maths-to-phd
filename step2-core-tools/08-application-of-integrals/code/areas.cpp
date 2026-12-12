// Step 2, Lesson 8: area between two curves, y = x and y = x², and the
// area of a lens-shaped window between y = 4 − x² and y = x² − 4.
#include <cmath>
#include <cstdio>
#include <functional>

double simpson(const std::function<double(double)>& f, double a, double b, int n = 2000) {
    double h = (b - a) / n, s = f(a) + f(b);
    for (int i = 1; i < n; ++i) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return s * h / 3;
}

int main() {
    auto top = [](double x) { return x; };
    auto bottom = [](double x) { return x * x; };
    // They meet where x = x², at 0 and 1
    double A = simpson([&](double x) { return top(x) - bottom(x); }, 0, 1);
    std::printf("Between y = x and y = x²: %.6f (exact 1/6 = %.6f)\n", A, 1.0 / 6);

    // Lens between y = 4 − x² (top) and y = x² − 4 (bottom), meeting at x = ±2
    double lens = simpson([](double x) { return (4 - x * x) - (x * x - 4); }, -2, 2);
    std::printf("Lens window: %.6f m² (exact 64/3 = %.6f)\n", lens, 64.0 / 3);
    std::printf("Glass at ₹1200 per m²: ₹%.0f\n", lens * 1200);

    // Monte Carlo check: throw random points in the 4 × 8 box around the lens
    unsigned s = 12345; int in = 0, N = 1000000;
    for (int i = 0; i < N; ++i) {
        s = s * 1103515245u + 12345u; double x = -2 + 4.0 * (s >> 8) / 16777216.0;
        s = s * 1103515245u + 12345u; double y = -4 + 8.0 * (s >> 8) / 16777216.0;
        if (y <= 4 - x * x && y >= x * x - 4) ++in;
    }
    std::printf("Monte Carlo with %d points: %.4f\n", N, 32.0 * in / N);
}
