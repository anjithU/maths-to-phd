// Lesson 2: Relations and functions, in Rust. Run: rustc relations.rs && ./relations
use std::collections::{HashMap, HashSet};

// A relation is a set of pairs. It's a function if no input repeats.
fn is_function(rel: &[(i32, i32)]) -> bool {
    let firsts: HashSet<i32> = rel.iter().map(|p| p.0).collect();
    firsts.len() == rel.len()
}

fn main() {
    let a = [1, 2, 3];
    let b = ['x', 'y'];
    let axb: Vec<(i32, char)> = a.iter().flat_map(|&p| b.iter().map(move |&q| (p, q))).collect();
    println!("A × B = {:?} (n = {})", axb, axb.len());

    let r = [(1, 1), (2, 4), (3, 9)];
    println!("function? {}", is_function(&r));
    println!("function? {}", is_function(&[(1, 2), (1, 3)]));

    // A HashMap *is* a function from keys to values: one value per key, by design.
    let price: HashMap<&str, u32> = HashMap::from([("tea", 20), ("coffee", 35), ("cake", 60)]);
    println!("price(coffee) = {}", price["coffee"]);

    // Functions as values, and composition
    let f = |x: f64| x * x;
    let g = |x: f64| 2.0 * x + 1.0;
    let fog = |x: f64| f(g(x));
    println!("(f∘g)(2) = {}, floor(-2.3) = {}, signum(-5) = {}", fog(2.0), (-2.3f64).floor(), (-5.0f64).signum());
}
