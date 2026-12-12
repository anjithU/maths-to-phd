// Step 2, Lesson 10: how a 3D game lights a triangle.
// The cross product gives the surface's normal; the dot product with the
// direction to the light gives its brightness (Lambert's cosine law).
#include <cmath>
#include <cstdio>

struct V { double x, y, z; };
V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
double dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
double len(V a) { return std::sqrt(dot(a, a)); }
V unit(V a) { double l = len(a); return {a.x / l, a.y / l, a.z / l}; }

int main() {
    V A{0, 0, 0}, B{4, 0, 0}, C{0, 3, 2};
    V n = cross(B - A, C - A);
    std::printf("Normal AB × AC = (%g, %g, %g)\n", n.x, n.y, n.z);
    std::printf("Triangle area = |AB × AC| / 2 = %.4f\n", len(n) / 2);
    V nu = unit(n);
    const char* shades = " .:-=+*#%@";
    for (double sun = 0; sun <= 180; sun += 30) {
        double r = sun * std::acos(-1.0) / 180;
        V light = unit({0, std::cos(r), std::sin(r)});
        double b = std::fmax(0.0, dot(nu, light));
        std::printf("sun at %3.0f°: brightness %.3f  %c%c%c%c\n", sun, b, shades[(int)(b * 9)], shades[(int)(b * 9)], shades[(int)(b * 9)], shades[(int)(b * 9)]);
    }
}
