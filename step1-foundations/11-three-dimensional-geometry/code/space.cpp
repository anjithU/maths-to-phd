// Lesson 11: 3D geometry, in C++17.
// Run: g++ -std=c++17 space.cpp -o space && ./space
// A tiny 3D vector type with operator overloading, the core of every physics engine.
#include <cmath>
#include <cstdio>

struct V3 {
    double x, y, z;
    V3 operator-(const V3& o) const { return {x - o.x, y - o.y, z - o.z}; }
    V3 operator+(const V3& o) const { return {x + o.x, y + o.y, z + o.z}; }
    V3 operator*(double k) const { return {x * k, y * k, z * k}; }
    double len() const { return std::sqrt(x * x + y * y + z * z); }
};

int main() {
    V3 P{1, -2, 3}, Q{3, 4, 6};
    std::printf("|PQ| = %.4f\n", (Q - P).len());

    // Points that divide PQ: P + t(Q − P) for t from 0 to 1
    for (double t = 0; t <= 1.0001; t += 0.25) {
        V3 R = P + (Q - P) * t;
        std::printf("t = %.2f -> (%.2f, %.2f, %.2f)\n", t, R.x, R.y, R.z);
    }

    // Is a satellite at (7000, 0, 1200) km within 8000 km of Earth's centre?
    V3 sat{7000, 0, 1200};
    std::printf("satellite distance %.1f km: %s\n", sat.len(), sat.len() < 8000 ? "inside" : "outside");
}
