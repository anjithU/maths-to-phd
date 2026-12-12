// Step 2, Lesson 7: the area under the bell curve.
// The normal distribution has no antiderivative in elementary functions,
// so ∫ e^(−x²/2) dx must be computed numerically. Here with Simpson's rule.
#include <cmath>
#include <cstdio>

double phi(double x) { return std::exp(-x * x / 2) / std::sqrt(2 * std::acos(-1.0)); }

double simpson(double (*f)(double), double a, double b, int n) {
    double h = (b - a) / n, s = f(a) + f(b);
    for (int i = 1; i < n; ++i) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return s * h / 3;
}

int main() {
    std::printf("Probability a measurement lies within k standard deviations:\n");
    for (int k = 1; k <= 3; ++k) {
        double p = simpson(phi, -k, k, 200);
        std::printf("  k = %d: %.6f  (%.2f%%)  check with erf: %.6f\n", k, p, 100 * p, std::erf(k / std::sqrt(2.0)));
    }
    std::printf("Total area from -8 to 8: %.10f (should be 1)\n", simpson(phi, -8, 8, 400));
    // Exam scores with mean 60, sd 12: what fraction score above 80?
    double z = (80.0 - 60.0) / 12.0;
    std::printf("Mean 60, sd 12: fraction above 80 = %.4f\n", 0.5 - simpson(phi, 0, z, 200));
}
