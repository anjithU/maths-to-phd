// Lesson 3: Trigonometric functions, in C++17.
// Run: g++ -std=c++17 trig.cpp -o trig && ./trig
#include <cmath>
#include <cstdio>

const double PI = std::acos(-1.0);   // a neat way to get π exactly

// sin and cos from Taylor series, the way a maths library starts out
double my_sin(double x) {
    x = std::fmod(x, 2 * PI);         // reduce the angle first: sin is periodic
    double term = x, sum = x;
    for (int k = 1; k < 12; ++k) {
        term *= -x * x / ((2 * k) * (2 * k + 1));
        sum += term;
    }
    return sum;
}

int main() {
    std::printf("%6s %10s %10s\n", "deg", "my_sin", "std::sin");
    for (int d = 0; d <= 360; d += 45) {
        double x = d * PI / 180;
        std::printf("%6d %10.6f %10.6f\n", d, my_sin(x), std::sin(x));
    }
    // Real world: angle of elevation. You stand 30 m from a tower and look up 50°.
    double h = 30 * std::tan(50 * PI / 180);
    std::printf("Tower height: %.2f m\n", h);
    // Compound angle: cos(A − B) = cos A cos B + sin A sin B
    double A = 60 * PI / 180, B = 45 * PI / 180;
    std::printf("cos 15° = %.6f = %.6f\n", std::cos(A - B), std::cos(A) * std::cos(B) + std::sin(A) * std::sin(B));
}
