console.log("1. console.log() → Used to print normal messages.");
console.info("2. console.info() → Used to display informational messages.");
console.warn("3. console.warn() → Used to show warning messages.");
console.error("4. console.error() → Used to show error messages.");

// 5️⃣ console.time() and console.timeEnd() – measure execution time
console.time("TimerDemo");
for (let i = 0; i < 1e6; i++) {} // simple loop
console.timeEnd("TimerDemo");
