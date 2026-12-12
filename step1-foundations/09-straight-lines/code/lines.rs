// Lesson 9: Straight lines, in Rust. Run: rustc lines.rs && ./lines
// Bresenham's algorithm: draw a straight line on a pixel grid using only integers.
// Every screen, printer and plotter does this.
fn bresenham(mut x0: i32, mut y0: i32, x1: i32, y1: i32) -> Vec<(i32, i32)> {
    let (dx, dy) = ((x1 - x0).abs(), -(y1 - y0).abs());
    let (sx, sy) = (if x0 < x1 { 1 } else { -1 }, if y0 < y1 { 1 } else { -1 });
    let mut err = dx + dy;
    let mut pts = vec![];
    loop {
        pts.push((x0, y0));
        if x0 == x1 && y0 == y1 { break; }
        let e2 = 2 * err;
        if e2 >= dy { err += dy; x0 += sx; }
        if e2 <= dx { err += dx; y0 += sy; }
    }
    pts
}

fn main() {
    let pts = bresenham(0, 0, 30, 11);
    for y in (0..=11).rev() {
        let row: String = (0..=30).map(|x| if pts.contains(&(x, y)) { '█' } else { '·' }).collect();
        println!("{}", row);
    }
    println!("slope 11/30 ≈ {:.3}, drawn with {} pixels", 11.0 / 30.0, pts.len());
}
