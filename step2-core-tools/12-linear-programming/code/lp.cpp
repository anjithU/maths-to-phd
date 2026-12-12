// Step 2, Lesson 12: integer answers. Corner points can be fractions, but you
// can't make 3.5 tables. Check every whole-number plan near the optimum.
#include <cstdio>

int main() {
    // Maximise 300x + 200y with 2x + y <= 40, x + 2y <= 50, x, y >= 0
    int bx = 0, by = 0, best = -1, feasible = 0;
    for (int x = 0; x <= 40; ++x)
        for (int y = 0; y <= 50; ++y) {
            if (2 * x + y > 40 || x + 2 * y > 50) continue;
            ++feasible;
            int z = 300 * x + 200 * y;
            if (z > best) { best = z; bx = x; by = y; }
        }
    std::printf("Furniture: %d whole-number plans are feasible\n", feasible);
    std::printf("Best: %d tables, %d chairs, profit %d\n", bx, by, best);

    // A problem whose corner is not a whole number:
    // maximise 5x + 4y with 6x + 4y <= 24, x + 2y <= 6
    // Corner optimum is (3, 1.5) with Z = 21. What about integers?
    best = -1;
    for (int x = 0; x <= 6; ++x)
        for (int y = 0; y <= 6; ++y)
            if (6 * x + 4 * y <= 24 && x + 2 * y <= 6 && 5 * x + 4 * y > best) { best = 5 * x + 4 * y; bx = x; by = y; }
    std::printf("Paint factory: LP corner (3, 1.5) gives 21, best whole plan (%d, %d) gives %d\n", bx, by, best);
}
