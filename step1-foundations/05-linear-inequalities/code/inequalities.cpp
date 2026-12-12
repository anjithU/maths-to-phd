// Lesson 5: Linear inequalities, in C++17.
// Run: g++ -std=c++17 inequalities.cpp -o ineq && ./ineq
#include <cstdio>

int main() {
    // Feasible region: the integer points that satisfy every constraint.
    // A small factory makes x chairs and y tables per day.
    //   wood:   2x + 5y <= 40
    //   labour: 3x + 2y <= 30
    //   x >= 0, y >= 0
    int best = -1, bx = 0, by = 0;
    std::printf("Feasible region (# = allowed):\n");
    for (int y = 10; y >= 0; --y) {
        std::printf("%2d ", y);
        for (int x = 0; x <= 12; ++x) {
            bool ok = 2 * x + 5 * y <= 40 && 3 * x + 2 * y <= 30;
            std::printf("%c ", ok ? '#' : '.');
            int profit = 300 * x + 500 * y;            // ₹ per chair, per table
            if (ok && profit > best) { best = profit; bx = x; by = y; }
        }
        std::printf("\n");
    }
    std::printf("   x: 0 .. 12\nBest plan: %d chairs, %d tables, profit Rs %d\n", bx, by, best);
    // This search is a preview of linear programming in Class 12.
}
