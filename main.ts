// Washing machine sock excuse, first entry.
// Rule: first person, one line, 160 characters max.
// Petty specific grudge beats generic lost-sock jokes.
// The left argyle sock pins the scene precisely.
// Sunday overload is the owner habit resented.
// Severance payment is the late punchline turn.
// Machine voice stays calm and judgmental.
// No quotation marks around the whole line.
// Woolly keeps the image soft and funny.
// Everyone has overloaded a washer on Sunday.
// The sock becomes wages, not a mystery.
// Under the limit with characters to spare.
// Revision pass one: kept the argyle detail.
// Revision pass two: final line locked, 130 chars.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I kept the left argyle one because you overload me every Sunday, then act surprised when I take a small, woolly severance payment.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
