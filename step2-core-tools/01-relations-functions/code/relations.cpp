// Step 2, Lesson 1: Relations and functions, in C++17.
// Run: g++ -std=c++17 relations.cpp -o relations && ./relations
// Brute force checks the counting formulas: from an m-set to an n-set there are
// n^m functions and nPm one-one functions; onto functions need inclusion-exclusion.
#include <cstdio>
#include <set>
#include <vector>

int main() {
    for (int m = 1; m <= 4; ++m)
        for (int n = 1; n <= 4; ++n) {
            int total = 1; for (int i = 0; i < m; ++i) total *= n;
            int injective = 0, surjective = 0;
            for (int code = 0; code < total; ++code) {
                std::vector<int> f; int c = code;
                for (int i = 0; i < m; ++i) { f.push_back(c % n); c /= n; }   // f(i) for i in A
                std::set<int> image(f.begin(), f.end());
                if ((int)image.size() == m) ++injective;
                if ((int)image.size() == n) ++surjective;
            }
            std::printf("|A|=%d |B|=%d: %3d functions, %2d one-one, %2d onto\n", m, n, total, injective, surjective);
        }
}
