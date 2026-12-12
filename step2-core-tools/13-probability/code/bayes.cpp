// Step 2, Lesson 13: the Monty Hall problem, simulated.
// A car is behind one of three doors. You pick one; the host, who knows,
// opens another door with a goat. Should you switch?
#include <cstdio>
#include <random>

int main() {
    std::mt19937 rng(2026);
    std::uniform_int_distribution<int> door(0, 2);
    const int N = 1000000;
    int stayWins = 0, switchWins = 0;
    for (int i = 0; i < N; ++i) {
        int car = door(rng), pick = door(rng), open;
        do { open = door(rng); } while (open == car || open == pick);
        int other = 3 - pick - open;
        stayWins += (pick == car);
        switchWins += (other == car);
    }
    std::printf("Stay:   %.4f (theory 1/3)\n", (double)stayWins / N);
    std::printf("Switch: %.4f (theory 2/3)\n", (double)switchWins / N);
    // Bayes: P(car behind door 2 | host opens door 3, you picked door 1)
    // = P(open 3 | car 2) P(car 2) / P(open 3) = (1 × 1/3) / (1/2) = 2/3
    std::printf("Bayes: (1 × 1/3) / (1/2) = %.4f\n", (1.0 / 3) / 0.5);
}
