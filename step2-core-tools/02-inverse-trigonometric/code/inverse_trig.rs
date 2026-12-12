// Step 2, Lesson 2: Inverse trig, in Rust. Run: rustc inverse_trig.rs && ./inverse_trig
// Invert sin yourself by bisection: on [−π/2, π/2] sin is increasing, so we can
// search for the angle whose sine is x. This is exactly why the range is restricted.
fn my_asin(x: f64) -> f64 {
    let (mut lo, mut hi) = (-std::f64::consts::FRAC_PI_2, std::f64::consts::FRAC_PI_2);
    for _ in 0..60 {
        let mid = (lo + hi) / 2.0;
        if mid.sin() < x { lo = mid; } else { hi = mid; }
    }
    (lo + hi) / 2.0
}

fn main() {
    for x in [-1.0, -0.5, 0.0, 0.5, 0.866025403784, 1.0] {
        println!("asin({:>6.3}) mine {:>9.6}  std {:>9.6}", x, my_asin(x), f64::asin(x));
    }
    // Mādhava's faster series: π = √12 (1 − 1/(3·3) + 1/(5·3²) − 1/(7·3³) + …)
    let mut s = 0.0;
    for k in 0..25 { s += (-1f64).powi(k) / ((2 * k + 1) as f64 * 3f64.powi(k)); }
    println!("Mādhava–Sharma series, 25 terms: π ≈ {:.15}", 12f64.sqrt() * s);
}
