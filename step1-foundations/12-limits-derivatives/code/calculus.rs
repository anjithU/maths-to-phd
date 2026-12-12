// Lesson 12: Limits and derivatives, in Rust. Run: rustc calculus.rs && ./calculus
// Newton's method: follow the tangent line to find where f(x) = 0.
// To find √2, solve f(x) = x² − 2 = 0. Each step: x_new = x − f(x)/f'(x).
fn main() {
    let f = |x: f64| x * x - 2.0;
    let df = |x: f64| 2.0 * x;
    let mut x = 1.0;
    for i in 1..=6 {
        x = x - f(x) / df(x);
        println!("step {}: x = {:.15}", i, x);
    }
    println!("true √2  = {:.15}", 2f64.sqrt());
    // The number of correct digits roughly doubles each step: the power of the derivative.

    // Limit check: (1 + 1/n)^n approaches e as n grows
    for n in [1u32, 10, 100, 10_000, 1_000_000] {
        println!("n = {:>9}: (1 + 1/n)^n = {:.8}", n, (1.0 + 1.0 / n as f64).powi(n as i32));
    }
    println!("e = {:.8}", std::f64::consts::E);
}
