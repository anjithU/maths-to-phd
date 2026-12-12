// Lesson 8: Sequences and series, in C++17.
// Run: g++ -std=c++17 sequences.cpp -o seq && ./seq
#include <cstdio>
#include <cmath>

int main() {
    // Fibonacci and the golden ratio: F(n+1)/F(n) -> φ = (1 + √5)/2
    unsigned long long a = 1, b = 1;
    for (int n = 2; n <= 40; ++n) {
        unsigned long long c = a + b; a = b; b = c;
        if (n % 8 == 0) std::printf("F(%d) = %llu, ratio %.10f\n", n + 1, b, (double)b / a);
    }
    std::printf("golden ratio φ = %.10f\n", (1 + std::sqrt(5.0)) / 2);

    // Doubling grows faster than you think: a grain of rice on square 1,
    // two on square 2, four on square 3 … of a chessboard. Total = 2^64 − 1.
    unsigned long long total = 0, grains = 1;
    for (int sq = 1; sq <= 64; ++sq) { total += grains; grains *= 2; }
    std::printf("rice on the chessboard: %llu grains\n", total);
}
