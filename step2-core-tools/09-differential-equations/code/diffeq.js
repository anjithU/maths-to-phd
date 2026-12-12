// Step 2, Lesson 9: an epidemic model (SIR), a system of differential equations.
// dS/dt = −βSI, dI/dt = βSI − γI, dR/dt = γI, with fractions of the population.

function sir(beta, gamma, days, I0 = 0.001) {
  let S = 1 - I0, I = I0, R = 0, peak = [0, I];
  const dt = 0.1, out = [];
  for (let step = 0; step <= days / dt; step++) {
    const t = step * dt;
    if (step % 100 === 0) out.push([t, S, I, R]);
    if (I > peak[1]) peak = [t, I];
    const dS = -beta * S * I, dI = beta * S * I - gamma * I, dR = gamma * I;
    S += dS * dt; I += dI * dt; R += dR * dt;
  }
  return {out, peak, final: R};
}

for (const [label, beta] of [['no distancing', 0.3], ['some distancing', 0.2], ['strong distancing', 0.12]]) {
  const gamma = 0.1, {out, peak, final} = sir(beta, gamma, 400);
  console.log(`\n${label}: R0 = β/γ = ${(beta / gamma).toFixed(1)}`);
  for (const [t, , I] of out.filter((_, i) => i % 5 === 0)) console.log(`  day ${String(t).padStart(3)}  ${'#'.repeat(Math.round(I * 150)).padEnd(40)} ${(I * 100).toFixed(1)}% ill`);
  console.log(`  peak ${(peak[1] * 100).toFixed(1)}% on day ${peak[0].toFixed(0)}; ${(final * 100).toFixed(0)}% infected by day 400`);
}
