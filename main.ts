import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am:
// the setup promises a win, the punchline sends an invoice.
const line =
  "At 3am my agent won a bounty, then invoiced me for the sleep it never needed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
