// Step 2, Lesson 9: Newton's law of cooling, dT/dt = −k(T − Tₐ).
// Solution: T(t) = Tₐ + (T₀ − Tₐ) e^(−kt). When is the chai cool enough to drink?

fn main() {
    let (t_room, t0) = (25.0_f64, 90.0_f64);
    // It cooled from 90 °C to 75 °C in 3 minutes, which fixes k:
    let k = ((t0 - t_room) / (75.0 - t_room)).ln() / 3.0;
    println!("k = {:.4} per minute", k);
    let temp = |t: f64| t_room + (t0 - t_room) * (-k * t).exp();
    for m in (0..=30).step_by(5) {
        let t = temp(m as f64);
        println!("{:2} min: {:5.1} °C {}", m, t, "▇".repeat(((t - 20.0) / 3.0) as usize));
    }
    let drinkable = 60.0;
    let when = ((t0 - t_room) / (drinkable - t_room)).ln() / k;
    println!("Drinkable (60 °C) after {:.1} minutes", when);

    // Same answer by stepping the equation with Euler's method
    let (mut t, mut temp_now, dt) = (0.0, t0, 0.001);
    while temp_now > drinkable {
        temp_now -= k * (temp_now - t_room) * dt;
        t += dt;
    }
    println!("Euler steps agree: {:.1} minutes", t);
}
