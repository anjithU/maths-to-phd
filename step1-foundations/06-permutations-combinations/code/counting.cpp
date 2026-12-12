// Lesson 6: Permutations and combinations, in C++17.
// Run: g++ -std=c++17 counting.cpp -o counting && ./counting
#include <algorithm>
#include <cstdio>
#include <string>

// nCr without overflow for moderate n: multiply and divide step by step
unsigned long long nCr(int n, int r) {
    if (r > n - r) r = n - r;
    unsigned long long c = 1;
    for (int i = 1; i <= r; ++i) c = c * (n - r + i) / i;   // always exact
    return c;
}

int main() {
    // std::next_permutation walks every arrangement in dictionary order
    std::string s = "ABC";
    int count = 0;
    do { std::printf("%s ", s.c_str()); ++count; } while (std::next_permutation(s.begin(), s.end()));
    std::printf("\n%d arrangements of ABC (3! = 6)\n", count);

    // With repeated letters, next_permutation skips duplicates automatically
    std::string w = "AABB";
    count = 0;
    do ++count; while (std::next_permutation(w.begin(), w.end()));
    std::printf("AABB has %d distinct arrangements (4!/(2!2!) = 6)\n", count);

    std::printf("Lottery 6 of 49: 1 in %llu\n", nCr(49, 6));
    std::printf("Ways to pick a cricket XI from 15: %llu\n", nCr(15, 11));
}
