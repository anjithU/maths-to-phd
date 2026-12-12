// Lesson 13: Statistics, in JavaScript. Run: node stats.js
// Welford's algorithm: update the mean and variance one value at a time,
// without storing the data. Fitness trackers and servers use this for live stats.
class Running {
  n = 0; mean = 0; m2 = 0;
  push(x) {
    this.n++;
    const d = x - this.mean;
    this.mean += d / this.n;
    this.m2 += d * (x - this.mean);
  }
  get variance() { return this.n ? this.m2 / this.n : 0; }
  get sd() { return Math.sqrt(this.variance); }
}

const r = new Running();
const heartRate = [72, 75, 71, 90, 88, 76, 74, 73, 110, 77];
for (const x of heartRate) {
  r.push(x);
  console.log(`after ${String(r.n).padStart(2)} readings: mean ${r.mean.toFixed(2)}, SD ${r.sd.toFixed(2)}`);
}
// Flag readings more than 2 SDs from the mean
console.log("unusual:", heartRate.filter(x => Math.abs(x - r.mean) > 2 * r.sd));
