// Lesson 1: Sets, in Rust
// BTreeSet keeps elements sorted. Run: rustc sets.rs && ./sets
use std::collections::BTreeSet;

fn main() {
    let u: BTreeSet<u32> = (1..=12).collect();
    let a: BTreeSet<u32> = u.iter().copied().filter(|x| x % 2 == 0).collect();
    let b: BTreeSet<u32> = u.iter().copied().filter(|x| x % 3 == 0).collect();

    println!("A ∪ B = {:?}", &a | &b);
    println!("A ∩ B = {:?}", &a & &b);
    println!("A − B = {:?}", &a - &b);
    println!("A′    = {:?}", &u - &a);
    println!("A ⊆ U ? {}", a.is_subset(&u));

    // De Morgan's law: (A ∪ B)′ = A′ ∩ B′
    assert_eq!(&u - &(&a | &b), &(&u - &a) & &(&u - &b));

    // Sets as bits: a u16 can hold any subset of {1..12}.
    // Union is OR, intersection is AND. This is how fast set code works.
    let bits = |s: &BTreeSet<u32>| s.iter().fold(0u16, |m, x| m | 1 << x);
    let (ma, mb) = (bits(&a), bits(&b));
    println!("A as bits {:013b}, A∩B has {} elements", ma, (ma & mb).count_ones());

    println!("{{a,b,c}} has {} subsets", 1u32 << 3);
}
