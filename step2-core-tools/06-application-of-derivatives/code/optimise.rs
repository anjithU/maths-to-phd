// Step 2, Lesson 6: Newton's method uses the tangent line to find roots fast,
// and finding where f'(x) = 0 is how we find maxima and minima.

fn newton<F: Fn(f64) -> f64, G: Fn(f64) -> f64>(f: F, df: G, mut x: f64) -> f64 {
    for i in 0..8 {
        let next = x - f(x) / df(x);
        println!("  step {}: x = {:.12}", i + 1, next);
        if (next - x).abs() < 1e-13 {
            return next;
        }
        x = next;
    }
    x
}

fn main() {
    println!("√2 as the root of x² − 2:");
    let r = newton(|x| x * x - 2.0, |x| 2.0 * x, 1.0);
    println!("  result {:.12}, true {:.12}", r, 2f64.sqrt());

    // A timber problem: the strongest beam from a log of diameter 1 has
    // strength S(w) = w(1 − w²) (width w, depth² = 1 − w²). Max where S'(w) = 0.
    println!("Strongest beam: solve S'(w) = 1 − 3w² = 0");
    let w = newton(|w| 1.0 - 3.0 * w * w, |w| -6.0 * w, 0.8);
    println!("  w = {:.6} (1/√3), depth = {:.6}, depth/width = {:.4} (√2)", w, (1.0 - w * w).sqrt(), (1.0 - w * w).sqrt() / w);
    println!("  S''(w) = −6w = {:.3} < 0, so it is a maximum", -6.0 * w);
}
