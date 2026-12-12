// Lesson 14: Probability, in Rust. Run: rustc -O probability.rs && ./probability
// Estimate π by throwing random darts at a square. The chance of landing inside
// the quarter circle is (π/4) / 1, so π ≈ 4 × hits / throws. This is the Monte Carlo method.

// A tiny random number generator (xorshift) so we need no external crates
struct Rng(u64);
impl Rng {
    fn next(&mut self) -> f64 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        (self.0 >> 11) as f64 / (1u64 << 53) as f64
    }
}

fn main() {
    let mut rng = Rng(0x2545F4914F6CDD1D);
    let mut hits = 0u64;
    let mut throws = 0u64;
    for target in [100u64, 10_000, 1_000_000, 100_000_000] {
        while throws < target {
            let (x, y) = (rng.next(), rng.next());
            if x * x + y * y <= 1.0 { hits += 1; }
            throws += 1;
        }
        println!("{:>11} darts: π ≈ {:.6}", throws, 4.0 * hits as f64 / throws as f64);
    }
    println!("true π          = {:.6}", std::f64::consts::PI);
}
