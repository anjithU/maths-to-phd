// Step 2, Lesson 5: a parametric path. A point on a rolling wheel (a cycloid):
// x = r(t − sin t), y = r(1 − cos t). Its velocity is (dx/dt, dy/dt) and
// dy/dx = (dy/dt)/(dx/dt) = sin t / (1 − cos t).
#include <cmath>
#include <cstdio>

int main() {
    const double r = 0.35;  // bicycle wheel radius in metres
    const double PI = std::acos(-1.0);
    std::printf("%6s %8s %8s %10s %10s %12s\n", "t", "x", "y", "dx/dt", "dy/dt", "dy/dx");
    for (int k = 0; k <= 8; ++k) {
        double t = k * PI / 4;
        double x = r * (t - std::sin(t)), y = r * (1 - std::cos(t));
        double dx = r * (1 - std::cos(t)), dy = r * std::sin(t);
        if (std::fabs(dy) < 1e-12) dy = 0;
        double slope = std::fabs(dx) < 1e-12 ? NAN : dy / dx;
        std::printf("%6.3f %8.3f %8.3f %10.3f %10.3f %12.3f\n", t, x, y, dx, dy, slope);
    }
    // Check against a numerical derivative at t = 1
    double t = 1, h = 1e-6;
    auto X = [&](double s) { return r * (s - std::sin(s)); };
    auto Y = [&](double s) { return r * (1 - std::cos(s)); };
    double num = (Y(t + h) - Y(t - h)) / (X(t + h) - X(t - h));
    std::printf("\nAt t = 1: formula %.6f, numeric %.6f\n", std::sin(t) / (1 - std::cos(t)), num);
    std::printf("Speed of the point = r·√(2 − 2cos t); at the top (t = π) it is %.3f m per radian,\n", r * std::sqrt(2 - 2 * std::cos(PI)));
    std::printf("twice the bike's own speed, and at the ground (t = 0) it is 0: the touching point is still.\n");
}
