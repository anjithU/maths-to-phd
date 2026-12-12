"""Step 2, Lesson 13: conditional probability and Bayes' theorem,
computed exactly and checked by simulation."""
import random
from fractions import Fraction as F

random.seed(12)

# 1. Conditional probability by counting: two dice, given the sum is 8,
#    what is the chance that one die shows 3?
space = [(a, b) for a in range(1, 7) for b in range(1, 7)]
B = [w for w in space if sum(w) == 8]
A_and_B = [w for w in B if 3 in w]
print(f"P(a 3 | sum is 8) = {F(len(A_and_B), len(B))}  ({A_and_B} out of {B})")

# 2. Multiplication rule: draw 2 cards without replacement, both aces
print("P(two aces) = 4/52 × 3/51 =", F(4, 52) * F(3, 51))

# 3. Independence check: is 'first die even' independent of 'sum is 7'?
E = {w for w in space if w[0] % 2 == 0}
S7 = {w for w in space if sum(w) == 7}
pE, pS, pES = F(len(E), 36), F(len(S7), 36), F(len(E & S7), 36)
print(f"P(E)P(S7) = {pE * pS}, P(E ∩ S7) = {pES}, independent: {pE * pS == pES}")


# 4. Bayes' theorem: a medical test
def bayes(prior, sens, false_pos):
    """P(disease | positive) by the theorem of total probability and Bayes."""
    p_pos = prior * sens + (1 - prior) * false_pos
    return prior * sens / p_pos, p_pos


prior, sens, fp = F(1, 1000), F(99, 100), F(5, 100)
post, ppos = bayes(prior, sens, fp)
print(f"\nDisease in 1 of 1000, test catches 99%, false alarm 5%")
print(f"  P(positive) = {ppos} ≈ {float(ppos):.4f}")
print(f"  P(disease | positive) = {post} ≈ {float(post):.4f}  (under 2%!)")

# Simulate a million people to check
n, sick_pos, pos = 1_000_000, 0, 0
for _ in range(n):
    sick = random.random() < 0.001
    positive = random.random() < (0.99 if sick else 0.05)
    pos += positive
    sick_pos += sick and positive
print(f"  simulation: {sick_pos} of {pos} positives are sick = {sick_pos / pos:.4f}")

# A second, independent positive test: the posterior becomes the new prior
post2, _ = bayes(post, sens, fp)
print(f"  after a second positive test: {float(post2):.4f}")
