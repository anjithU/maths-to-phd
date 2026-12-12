// Lesson 1: Sets, in C++17
// Run: g++ -std=c++17 sets.cpp -o sets && ./sets
#include <algorithm>
#include <bitset>
#include <iostream>
#include <iterator>
#include <set>

using Set = std::set<int>;

void show(const char* name, const Set& s) {
    std::cout << name << " = {";
    for (auto it = s.begin(); it != s.end(); ++it)
        std::cout << (it == s.begin() ? "" : ", ") << *it;
    std::cout << "}\n";
}

// std::set is sorted, so the standard set algorithms work in one pass.
Set unite(const Set& a, const Set& b) {
    Set r; std::set_union(a.begin(), a.end(), b.begin(), b.end(), std::inserter(r, r.end())); return r;
}
Set meet(const Set& a, const Set& b) {
    Set r; std::set_intersection(a.begin(), a.end(), b.begin(), b.end(), std::inserter(r, r.end())); return r;
}
Set minus(const Set& a, const Set& b) {
    Set r; std::set_difference(a.begin(), a.end(), b.begin(), b.end(), std::inserter(r, r.end())); return r;
}

int main() {
    Set U, A, B;
    for (int x = 1; x <= 12; ++x) {
        U.insert(x);
        if (x % 2 == 0) A.insert(x);
        if (x % 3 == 0) B.insert(x);
    }
    show("A ∪ B", unite(A, B));
    show("A ∩ B", meet(A, B));
    show("A − B", minus(A, B));
    show("A′   ", minus(U, A));

    // De Morgan's law: (A ∪ B)′ = A′ ∩ B′
    std::cout << "De Morgan holds: " << std::boolalpha
              << (minus(U, unite(A, B)) == meet(minus(U, A), minus(U, B))) << "\n";

    // Sets as bits: std::bitset<13>, bit x set means x is in the set.
    std::bitset<13> a, b;
    for (int x : A) a.set(x);
    for (int x : B) b.set(x);
    std::cout << "A as bits " << a << ", |A ∩ B| = " << (a & b).count() << "\n";
}
