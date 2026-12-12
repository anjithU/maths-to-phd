// Step 2, Lesson 11: a drone delivery route. Direction cosines of each leg,
// and the angle the drone turns at each waypoint.

fn sub(a: [f64; 3], b: [f64; 3]) -> [f64; 3] { [a[0] - b[0], a[1] - b[1], a[2] - b[2]] }
fn dot(a: [f64; 3], b: [f64; 3]) -> f64 { a[0] * b[0] + a[1] * b[1] + a[2] * b[2] }
fn norm(a: [f64; 3]) -> f64 { dot(a, a).sqrt() }

fn main() {
    // waypoints in metres: depot, climb, cruise, over the river, drop point
    let route = [[0.0, 0.0, 0.0], [0.0, 0.0, 60.0], [300.0, 400.0, 60.0], [500.0, 400.0, 90.0], [500.0, 600.0, 20.0]];
    let mut total = 0.0;
    for i in 1..route.len() {
        let d = sub(route[i], route[i - 1]);
        let n = norm(d);
        total += n;
        println!("leg {}: length {:7.2} m, direction cosines ({:6.3}, {:6.3}, {:6.3}), l²+m²+n² = {:.3}",
                 i, n, d[0] / n, d[1] / n, d[2] / n, dot(d, d) / (n * n));
        if i >= 2 {
            let prev = sub(route[i - 1], route[i - 2]);
            let turn = (dot(prev, d) / (norm(prev) * n)).acos().to_degrees();
            println!("        turn at waypoint {}: {:.1}°", i - 1, turn);
        }
    }
    println!("total flight path {:.1} m", total);
}
