# Lesson 13: Statistics, in Python. Run: python3 stats.py
import statistics as st

data = [6, 7, 10, 12, 13, 4, 8, 12]
n = len(data)
mean = sum(data) / n
med = st.median(data)
print("data:", data, "| mean", mean, "| median", med, "| range", max(data) - min(data))

# Mean deviation: the average distance from the centre
md_mean = sum(abs(x - mean) for x in data) / n
md_median = sum(abs(x - med) for x in data) / n
print(f"mean deviation about mean {md_mean:.3f}, about median {md_median:.3f}")

# Variance and standard deviation (the textbook divides by n: population formulas)
var = sum((x - mean) ** 2 for x in data) / n
print(f"variance {var:.3f}, standard deviation {var ** 0.5:.3f}")
print("library check:", st.pvariance(data), st.pstdev(data))

# Frequency table: marks and how many students got them
marks = [10, 20, 30, 40, 50]
freq = [3, 8, 12, 5, 2]
N = sum(freq)
m = sum(x * f for x, f in zip(marks, freq)) / N
sd = (sum(f * (x - m) ** 2 for x, f in zip(marks, freq)) / N) ** 0.5
print(f"grouped: mean {m:.2f}, SD {sd:.2f}")

# Real world: which batter is more consistent? Smaller coefficient of variation wins.
a = [45, 52, 38, 61, 49, 55]
b = [12, 98, 5, 110, 30, 75]
for name, s in [("A", a), ("B", b)]:
    mu, sigma = st.mean(s), st.pstdev(s)
    print(f"Batter {name}: mean {mu:.1f}, SD {sigma:.1f}, CV {100 * sigma / mu:.1f}%")
