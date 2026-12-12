// Lesson 7: Binomial theorem, in Rust. Run: rustc binomial.rs && ./binomial
// Colour Pascal's triangle by odd and even and a fractal appears: the Sierpinski triangle.
fn main() {
    let n = 32;
    let mut row: Vec<u64> = vec![1];
    for i in 0..n {
        let line: String = row.iter().map(|&x| if x % 2 == 1 { "▲ " } else { "  " }).collect();
        println!("{}{}", " ".repeat(n - i), line);
        // next row, keeping numbers mod 2 so they never overflow
        let mut next = vec![1u64];
        for j in 0..row.len() - 1 { next.push((row[j] + row[j + 1]) % 2); }
        next.push(1);
        row = next;
    }
    // Lucas' theorem explains it: nCr is odd exactly when (r & !n) == 0
    let (nn, r) = (12u32, 4u32);
    println!("12C4 = 495 is odd? {}", (r & !nn) == 0);
}
