// Step 2, Lesson 4: a mixing problem solved as AX = B with X = A⁻¹B.
// A shop sells three snack packs. Each pack holds different amounts of
// nuts, raisins and oats. Given how much of each was used in a day,
// how many of each pack were sold?

type M3 = [[f64; 3]; 3];

fn det(a: &M3) -> f64 {
    a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
        - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
        + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0])
}

fn cofactor(a: &M3, i: usize, j: usize) -> f64 {
    // the 2 × 2 minor left after deleting row i and column j
    let r: Vec<usize> = (0..3).filter(|&k| k != i).collect();
    let c: Vec<usize> = (0..3).filter(|&k| k != j).collect();
    let m = a[r[0]][c[0]] * a[r[1]][c[1]] - a[r[0]][c[1]] * a[r[1]][c[0]];
    if (i + j) % 2 == 0 { m } else { -m }
}

fn inverse(a: &M3) -> Option<M3> {
    let d = det(a);
    if d.abs() < 1e-12 {
        return None;
    }
    let mut inv = [[0.0; 3]; 3];
    for i in 0..3 {
        for j in 0..3 {
            inv[i][j] = cofactor(a, j, i) / d; // adjoint is the transpose of cofactors
        }
    }
    Some(inv)
}

fn main() {
    // rows: grams of nuts, raisins, oats; columns: packs P, Q, R
    let a: M3 = [[30.0, 20.0, 10.0], [10.0, 30.0, 20.0], [20.0, 10.0, 40.0]];
    let used = [1150.0, 1150.0, 1550.0];
    println!("|A| = {}", det(&a));
    match inverse(&a) {
        Some(inv) => {
            let x: Vec<f64> = (0..3).map(|i| (0..3).map(|k| inv[i][k] * used[k]).sum()).collect();
            println!("Packs sold: P = {:.0}, Q = {:.0}, R = {:.0}", x[0], x[1], x[2]);
            for i in 0..3 {
                let back: f64 = (0..3).map(|k| a[i][k] * x[k]).sum();
                println!("  check row {}: {:.0} g (expected {})", i + 1, back, used[i]);
            }
        }
        None => println!("No unique answer: the determinant is zero."),
    }

    // A singular system: the third pack is just the first two mixed.
    let s: M3 = [[1.0, 2.0, 3.0], [2.0, 1.0, 3.0], [1.0, 1.0, 2.0]];
    println!("Second recipe |A| = {} so inverse exists: {}", det(&s), inverse(&s).is_some());
}
