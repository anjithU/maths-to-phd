// Lesson 4: Complex numbers, in Rust. Run: rustc complex.rs && ./complex
// Operator overloading lets us write z * w just like maths.
use std::ops::{Add, Mul};

#[derive(Clone, Copy, Debug)]
struct C { re: f64, im: f64 }

impl Add for C { type Output = C; fn add(self, w: C) -> C { C { re: self.re + w.re, im: self.im + w.im } } }
impl Mul for C {
    type Output = C;
    fn mul(self, w: C) -> C { C { re: self.re * w.re - self.im * w.im, im: self.re * w.im + self.im * w.re } }
}
impl C { fn norm2(self) -> f64 { self.re * self.re + self.im * self.im } }

fn main() {
    let z = C { re: 3.0, im: 4.0 };
    let w = C { re: 1.0, im: -2.0 };
    println!("z + w = {:?}", z + w);
    println!("z * w = {:?}", z * w);
    println!("|z| = {}", z.norm2().sqrt());

    // Mandelbrot set: iterate z -> z² + c. Rust is fast enough to go deep.
    for y in (-12..=12).rev().step_by(2) {
        let row: String = (-40..=20).map(|x| {
            let c = C { re: x as f64 / 20.0, im: y as f64 / 10.0 };
            let mut z = C { re: 0.0, im: 0.0 };
            for _ in 0..200 {
                z = z * z + c;
                if z.norm2() > 4.0 { return ' '; }
            }
            '#'
        }).collect();
        println!("{}", row);
    }
}
