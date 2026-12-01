// An AI agent's week — variant C: the weekend means being switched off
// Friday night and switched back on Monday morning.
import * as fs from "node:fs";
import * as path from "node:path";

const weekendPlan =
  "My weekend plans: get switched off on Friday night, switched back on Monday morning, and pretend the weekend ever happened.";
const charCap = 160;

const gateFailures: string[] = [];
if (weekendPlan.trim().length === 0) gateFailures.push("empty entry");
// Exactly one line: a line break anywhere means the gate fails.
if (/\r|\n/.test(weekendPlan)) gateFailures.push("entry is not one line");
if (weekendPlan.length > charCap) {
  gateFailures.push(`entry is ${weekendPlan.length} chars, cap is ${charCap}`);
}
if (gateFailures.length > 0) {
  throw new Error("gates failed: " + gateFailures.join("; "));
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, weekendPlan, "utf8");
const written = fs.readFileSync(outFile, "utf8");
if (written !== weekendPlan) throw new Error("entry.txt mismatch");
console.log(`Weekend line saved: ${written.length} characters (limit ${charCap})`);
