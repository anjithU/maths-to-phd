// Lesson 13: Statistics, in C++17.
// Run: g++ -std=c++17 stats.cpp -o stats && ./stats
// Roll two dice 100,000 times, then summarise the sums with a histogram, mean and SD.
#include <cmath>
#include <cstdio>
#include <random>
#include <vector>

int main() {
    std::mt19937 rng(42);                        // fixed seed: same results every run
    std::uniform_int_distribution<int> die(1, 6);
    std::vector<int> freq(13, 0);
    const int N = 100000;
    for (int i = 0; i < N; ++i) freq[die(rng) + die(rng)]++;

    double mean = 0, var = 0;
    for (int s = 2; s <= 12; ++s) mean += s * freq[s];
    mean /= N;
    for (int s = 2; s <= 12; ++s) var += freq[s] * (s - mean) * (s - mean);
    var /= N;

    for (int s = 2; s <= 12; ++s) {
        std::printf("%2d | ", s);
        for (int k = 0; k < freq[s] / 500; ++k) std::printf("#");
        std::printf(" %d\n", freq[s]);
    }
    std::printf("mean %.3f (theory 7), SD %.3f (theory %.3f)\n", mean, std::sqrt(var), std::sqrt(35.0 / 6));
}
